// Run with Node 22+ from the project root. No network calls or live credentials.
const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

function load(path, mocks = {}, fetch) {
  const js = ts.transpile(fs.readFileSync(path, "utf8"), {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  });
  const exports = {};
  new Function("exports", "require", "fetch", "process", "console", js)(
    exports, name => mocks[name], fetch, { env: { RESEND_API_KEY: "mock", SUPABASE_SERVICE_ROLE_KEY: "mock", DRIVE_BACKUP_URL:"https://example.invalid", DRIVE_BACKUP_SECRET:"x".repeat(32) } }, { error() {} }
  );
  return exports;
}

const limits = load("lib/upload-limits.ts");
function setup({ response = '{"ok":true}', failEmail = false, admin = true, failInsert = false } = {}) {
  const state = { objects: new Map(), emails: [] };
  const files = load("lib/application-files.ts", {
    "node:crypto": require("node:crypto"), "./upload-limits": limits,
  }, async path => {
    const bytes = state.objects.get(path);
    return new Response(bytes.slice(0,16), { status: 206,
      headers: { "content-range": "bytes 0-15/" + bytes.length } });
  });
  const storage = {
    async createSignedUploadUrl(key) { return {data: { signedUrl: key }}; },
    async createSignedUrl(key, ttl) {
      assert.equal(ttl, 60);
      assert(state.objects.has(key));
      return { data: { signedUrl: key } };
    },
  };
  const db = {
    storage: { from(name) { assert.equal(name, "application-files"); return storage; } },
    from() { return {
      async insert(row) {
        if (failInsert) return { error: { code: "23502" } };
        state.row = row;
        return {};
      },
      update(change) { return { eq(_, id) {
        assert.equal(id, state.row.id);
        Object.assign(state.row, change);
        return {};
      } }; },
      select(column) { return { eq: () => ({
        maybeSingle: () => ({ data: { path: state.row[column.split(":")[1]] } }),
      }) }; },
    }; },
  };
  state.upload = async (kind, bytes, name) => {
    const { url, ticket } = await files.issueUpload(db, kind, bytes.length, name);
    state.objects.set(url, bytes);
    return ticket;
  };
  state.startup = async () => request({ ...startup,
    pitchDeck: await state.upload("deck", "deck bytes", "deck.pdf"),
    testReport: await state.upload("report", "report bytes", "report.pdf"),
  });
  const mocks = {
    "next/server": { NextResponse: Response },
    "@/lib/application-files": files,
    "@/lib/upload-limits": limits,
    "@/lib/drive-backup": load("lib/drive-backup.ts", { "node:crypto": require("node:crypto") }),
    "@/lib/admin-auth": { isAdminAuthenticated: () => admin },
    "@/lib/supabase": { getSupabaseAdmin: () => db },
    resend: { Resend: class { emails = { send: mail => { state.emails.push(mail); return {error: failEmail}; } }; } },
  };
  state.post = load("app/api/apply/route.ts", mocks, (_, opts) => {
    state.sheet = JSON.parse(opts.body);
    return new Response(response);
  }).POST;
  state.job = load("app/api/careers/apply/route.ts", mocks).POST;
  state.get = load("app/api/admin/attachment/route.ts", mocks).GET;
  return state;
}
function request(fields) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  return new Request("https://example.invalid", { method: "POST", body });
}
const startup = {
  details: JSON.stringify({ program: "Test", founderFirstName: "Test", founderEmail: "test@example.invalid",
    founderPhone: "0", startupName: "Test", startupDescription: "Test" }),

};
test("uploads actual bytes and limits downloads to admins", async () => {
  const ctx = setup();
  assert.equal((await ctx.post(await ctx.startup())).status, 200);
  assert.equal(ctx.objects.get(ctx.row.pitch_deck), "deck bytes");
  assert.equal(ctx.objects.get(ctx.row.test_report), "report bytes");
  assert.equal(ctx.sheet.pitchDeck, "https://tgmath.org/api/admin/attachment?kind=deck&id=" + ctx.row.id + "&key=" + ctx.sheet.pitchDeck.split("&key=")[1]);
  assert.equal(ctx.row.sheet_status, "confirmed");
  for (const kind of ["deck", "report"]) {
    const req = new Request("https://example.invalid/?kind=" + kind + "&id=" + ctx.row.id);
    assert.equal((await ctx.get(req)).status, 302);
    assert.equal((await setup({ admin: false }).get(req)).status, 401);
    ctx.row[kind === "deck" ? "pitch_deck" : "test_report"] = "filename.pdf";
    assert.equal((await ctx.get(req)).status, 404);
  }
});
for (const response of ["<html>Error</html>", "{}", '{"ok":false}', '{"error":"failed","ok":true}']) {
  test("flags unconfirmed Sheets response " + response, async () => {
    const ctx = setup({ response });
    const result = await (await ctx.post(await ctx.startup())).json();
    assert.equal(result.savedToSheet, false);
    assert.equal(ctx.row.sheet_status, "unconfirmed");
    assert.match(ctx.emails[0].html, /sync unconfirmed/);
  });
}
test("per-file limits and ticket integrity", async () => {
  const ctx = setup();
  for (const [kind, mb, ext] of [["deck",25,"pdf"],["resume",10,"pdf"],["report",25,"pdf"],["video",100,"mp4"]]) {
    assert(limits.validUpload(kind, mb*1e6, "test."+ext));
    assert(!limits.validUpload(kind, mb*1e6+1, "test."+ext));
  }
  const ticket = await ctx.upload("deck", "deck", "deck.pdf");
  for (const pitchDeck of ["deck.pdf", ticket.replace("deck.pdf","fake.pdf")]) {
    assert.equal((await ctx.post(request({ ...startup, pitchDeck }))).status, 400);
  }
});
test("database outage preserves files and sends authenticated backup links", async () => {
  const ctx = setup({failInsert:true});
  const result = await (await ctx.post(await ctx.startup())).json();
  assert.equal(result.savedToDb, false);
  assert.equal(result.emailSent, true);
  assert.equal(ctx.objects.size, 2);
  const href = ctx.emails[0].html.match(/href="([^"]+recovery=[^"]+)"/)[1];
  assert.equal((await ctx.get(new Request(href))).status, 302);
  assert.equal((await setup({admin:false}).get(new Request(href))).status, 401);
});
test("storage outage flags missing files and rejects total failure", async () => {
  for (const failEmail of [true,false]) {
    const ctx = setup({failEmail});
    const res = await ctx.post(request({...startup, pitchDeck:"unavailable"}));
    assert.equal(res.status, failEmail ? 502 : 200);
    assert.match(ctx.emails[0].html,/missing files/);
    assert(!ctx.row);
  }
});
test("résumé stays private and backup email survives failed insert", async () => {
  for (const failInsert of [true,false]) {
    const ctx = setup({failInsert});
    const job = { jobTitle: "Test", name: "Test", email: "test@example.invalid", phone: "0" };
    const post = async bytes => ctx.job(request({ ...job, resume: await ctx.upload("resume",bytes,"resume.pdf") }));
    assert.equal((await post("invalid")).status, 400);
    assert.equal((await post("%PDF-test")).status, 201);
    assert.equal(ctx.emails[0].attachments, undefined);
    if (failInsert) assert.match(ctx.emails[0].html,/recovery=/);
    else assert.equal(ctx.objects.get(ctx.row.resume_url), "%PDF-test");
  }
});

test("Drive checks signatures, chunk progress, final size and receipt completeness", async () => {
  const crypto = require("node:crypto");
  const backup = load("lib/drive-backup.ts", {"node:crypto":crypto});
  const route = load("app/api/drive-backup/route.ts", {
    "node:crypto": crypto, "@/lib/drive-backup": backup, "@/lib/upload-limits": limits,
  }, async (url, opts) => {
    if (opts.method === "POST") {
      const {payload,signature} = JSON.parse(opts.body);
      assert.equal(signature,crypto.createHmac("sha256","x".repeat(32)).update(payload).digest("base64"));
      return Response.json({ok:true,sessions:[0,1].map(i=>"https://www.googleapis.com/upload/drive/v3/files?upload_id="+i)});
    }
    if (opts.headers["Content-Range"] === "bytes 0-3145727/3145730")
      return new Response(null,{status:308,headers:{Range:"bytes=0-3145727"}});
    return Response.json({size:url.endsWith("0")?3145730:2});
  });
  const init = await route.POST(new Request("https://example.invalid", {method:"POST",body:JSON.stringify({
    type:"startup",details:{founderEmail:"test@example.invalid",startupName:"Test"},
    files:[{kind:"deck",size:3145730,name:"deck.pdf"},{kind:"report",size:2,name:"report.pdf"}],
  })}));
  const {tickets} = await init.json();
  const put = (ticket,start,size) => route.PUT(new Request("https://example.invalid",{
    method:"PUT",headers:{"x-ticket":ticket,"x-offset":String(start)},body:new Uint8Array(size),
  }));
  assert.equal((await put(tickets[0]+"bad",0,2)).status,502);
  assert.equal((await put(tickets[0],0,3145728)).status,204);
  const form = new FormData();
  form.append("driveReceipt",(await (await put(tickets[0],3145728,2)).json()).receipt);
  assert.equal(backup.backupReference(form,"startup"),null);
  form.append("driveReceipt",(await (await put(tickets[1],0,2)).json()).receipt);
  assert(backup.backupReference(form,"startup"));
  assert.equal(backup.backupReference(form,"career"),null);
});
test("100 MB videos use two equally sized private uploads", async () => {
  const sizes = [];
  const client = load("lib/upload-client.ts", {"./upload-limits": limits}, async (url, opts) => {
    if (opts.method === "POST") return Response.json({url:"first",secondUrl:"second",ticket:"pair"});
    sizes.push(opts.body.size);
    return new Response();
  });
  const video = {name:"demo.mp4",size:100000000,slice:(start,end=100000000)=>({size:end-start})};
  assert.equal(await client.uploadApplicationFile("video",video),"pair");
  assert.deepEqual(sizes,[50000000,50000000]);
});
test("uses the exact production Sheet headers and preserves text fields", async () => {
  const ctx = setup();
  const details = {...JSON.parse(startup.details), founderPhone: "000123", hqCity:"Test City",
    startupDescription:"=sample", productDescription:"Example product", numFounders:"2", raisedFunding:"no"};
  const pitchDeck = await ctx.upload("deck", "deck", "test.pdf");
  await ctx.post(request({details:JSON.stringify(details), pitchDeck}));
  assert.equal(ctx.sheet["Name of the Startup"],"Test");
  assert.equal(ctx.sheet["Pitch Deck "],"https://tgmath.org/api/admin/attachment?kind=deck&id=" + ctx.row.id + "&key=" + ctx.sheet.pitchDeck.split("&key=")[1]);
  assert.equal(ctx.sheet["Head Quarters/Operational place"],"Test City");
  assert.equal(ctx.sheet["No of Founders"],"2");
  assert.equal(ctx.sheet["About Your Startup"],"'=sample");
  assert.equal(ctx.sheet["Raised any Funding?"],"no");
  assert.equal(ctx.sheet.Phone,"'000123");
});
test("multiple images remain individually downloadable and appear in the alert", async () => {
  const ctx = setup();
  const body = new FormData();
  body.set("details",startup.details);
  body.set("pitchDeck",await ctx.upload("deck","slide","deck.pdf"));
  for (const name of ["demo.jpg","lab.PNG"]) body.append("testReport",await ctx.upload("report",name,name));
  const response = await ctx.post(new Request("https://example.invalid",{method:"POST",body}));
  assert.equal(response.status,200);
  const paths = limits.reportPaths(ctx.row.test_report);
  assert.deepEqual(paths.map(path => ctx.objects.get(path)),["demo.jpg","lab.PNG"]);
  assert.match(ctx.emails[0].html,/demo.jpg, lab.PNG/);
  assert.equal(ctx.sheet["Test Report"],"demo.jpg, lab.PNG");
  for (const index of [0,1,2]) {
    const download = await ctx.get(new Request("https://example.invalid/?kind=report&id="+ctx.row.id+"&index="+index));
    if(index===2) assert.equal(download.status,404);
    else assert.equal(download.headers.get("location"),paths[index]);
  }
});
test("multiple uploads must be images within the combined limit", () => {
  const photo = {name:"demo.jpeg",size:12500000};
  assert.equal(limits.reportError([photo,photo]),"");
  assert.match(limits.reportError([photo,photo,photo]),/25 MB/);
  for(const name of ["report.pdf","demo.mp4"]) {
    assert.equal(limits.reportError([{name,size:10}]),"");
    assert.match(limits.reportError([photo,{name,size:10}]),/one report/);
  }
  assert.match(limits.reportError(Array(11).fill(photo)),/10 images/);
});
test("Drive issues one upload ticket per deck and image, rejects mixed selections", async () => {
  const crypto = require("node:crypto");
  const backup = load("lib/drive-backup.ts", {"node:crypto":crypto});
  const route = load("app/api/drive-backup/route.ts", {
    "node:crypto": crypto, "@/lib/drive-backup":backup, "@/lib/upload-limits":limits,
  }, async () => Response.json({ok:true,sessions:[0,1,2].map(i=>"https://www.googleapis.com/upload/drive/v3/files?upload_id="+i)}));
  const post = name => route.POST(new Request("https://example.invalid",{method:"POST",body:JSON.stringify({
    type:"startup",details:JSON.parse(startup.details),files:[
      {kind:"deck",name:"deck.pdf",size:100},{kind:"report",name:"demo.png",size:100},{kind:"report",name,size:100},
    ],
  })}));
  assert.equal((await (await post("test.jpeg")).json()).tickets.length,3);
  assert.equal((await post("report.pdf")).status,400);
});

test("deck share link opens without sign-in, and only that deck", async () => {
  const ctx = setup({ admin: false });
  await ctx.post(await ctx.startup());
  const link = ctx.sheet.pitchDeck;
  const status = async url => (await ctx.get(new Request(url))).status;
  assert.equal(await status(link), 302);
  assert.equal(await status(link.slice(0, -1) + (link.endsWith("0") ? "1" : "0")), 401);
  assert.equal(await status(link.replace("kind=deck", "kind=report")), 401);
  assert.equal(await status(link + "&recovery=" + ctx.row.test_report), 401);
  assert.equal(await status(link.replace(ctx.row.id, "00000000-0000-0000-0000-000000000000")), 401);
});
