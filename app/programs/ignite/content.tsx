"use client";
import { useEffect, useRef } from "react";
import "./ignite.css";

export function IgniteContent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const mount = () => {
      if (root.childElementCount) return;
      (window as any).mountIgnite(root);
    };
    if ((window as any).mountIgnite) return mount();
    const s = document.createElement("script");
    s.src = "/ignite/app.js";
    s.onload = mount;
    document.body.appendChild(s);
  }, []);
  return <div id="ignite" ref={ref} />;
}
