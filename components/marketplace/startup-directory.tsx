"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const sectors = [
  "Deep Tech",
  "Enterprise Tech",
  "Health Tech",
  "HR Tech",
  "Ed Tech",
  "Manufacturing",
  "Sustainability",
  "Fin Tech",
  "Marketing Tech",
  "Agri Tech",
  "Legal Tech",
  "Real Estate",
  "Consumer Tech",
] as const;

type Sector = (typeof sectors)[number];

type Startup = {
  name: string;
  sector: Sector;
  description?: string;
  product?: string;
  founder?: string;
  businessModel?: string;
  subSector?: string;
  website?: string;
};

const startupLogos: Record<string, string> = {
  "90Heal": "/startups/90heal.webp",
  "Advait Technology Labs Private Limited": "/startups/advait-labs.webp",
  "Agilean Solutions Private Limited": "/startups/acta.webp",
  "Andromeida Maritime Solutions Private Limited": "/startups/andromeida-maritime.webp",
  AppgoLive: "/startups/appgolive.webp",
  "ARVIS Digital Labs Private Limited": "/startups/automatr.webp",
  "August Devices India Private Limited": "/startups/august-devices.webp",
  "Automaton AI Infosystem Private Limited": "/startups/automaton-ai.webp",
  "Bizmorphic Research": "/startups/bizmorphic.webp",
  "Ciberts AI": "/startups/ciberts.webp",
  "Deepnet Labs": "/startups/deepnet-labs.webp",
  "Devorks Solutions Pvt Ltd": "/startups/devorks.webp",
  "Devzery Technologies Pvt Ltd": "/startups/devzery.webp",
  "DIBR Tech Private Limited": "/startups/agentanalytics.webp",
  "Digitalfabric Consulting Pvt Ltd": "/startups/digitalfabric.webp",
  "Drut Technologies": "/startups/corespan-systems.webp",
  "Eclatansys Information Private Limited": "/startups/eclatansys.webp",
  "Edgeble AI Technologies Private Limited": "/startups/edgeble.webp",
  Edutechex: "/startups/edutech.svg",
  "Etalogue Software Private Limited": "/startups/etalogue.webp",
  "FIO Labs": "/startups/fio-labs.webp",
  Flatmates: "/startups/flatmates.webp",
  "Futurus FinACE": "/startups/finaceverse.webp",
  "Giggr Technologies Private Limited": "/startups/giggr.webp",
  "Groat.io": "/startups/groat.webp",
  "Hire plusplus": "/startups/hire-plus-plus.webp",
  HyperleapAI: "/startups/hyperleap-ai.webp",
  "Ikonz Studios Private Limited": "/startups/ikonz.webp",
  "IL TalentFarm LLP": "/startups/talentfarm.webp",
  "Indo Euro Synchronisation Pvt Ltd": "/startups/indo-euro-synchronisation.webp",
  "Jivica AI": "/startups/jivica-ai.webp",
  "Kaashyap Energy Infrastructures Private Limited": "/startups/kaashyap-energy.webp",
  "KISAI Technologies Private Limited": "/startups/kis-ai.webp",
  "Legal Byte": "/startups/legal-byte.webp",
  "LeverLattice Innovations Private Limited": "/startups/vishwa-ai.webp",
  "Loop Reality Private Limited": "/startups/perspect-ai.webp",
  "Leeza App": "/startups/leeza.webp",
  "Makonis AI Solutions Pvt Ltd": "/startups/makonis-ai.webp",
  "Meeami Technologies": "/startups/meeami.webp",
  "Meridian Data Labs": "/startups/meridian-data-labs.webp",
  "Metabrix Labs": "/startups/metabrix-labs.webp",
  "Monitra Healthcare Private Limited": "/startups/monitra-healthcare.webp",
  "Nagent.AI": "/startups/nagent-ai.webp",
  "NicheBrains India Private Limited": "/startups/nichebrains.webp",
  "NRI PelliGola": "/startups/nri-pelligola.webp",
  "OnFinance AI": "/startups/onfinance.webp",
  PeoplePilot: "/startups/peoplepilot.webp",
  "Perceptyne Technologies Pvt Ltd": "/startups/perceptyne.webp",
  "Piatrika Biosystems Pvt Ltd": "/startups/piatrika-biosystems.webp",
  "Powerics Private Limited": "/startups/powerics.webp",
  "ProFinTech Technologies Pvt Ltd": "/startups/profintech.webp",
  "Providentia Labs Private Limited": "/startups/aihyr.webp",
  "Proxzar IT Automation": "/startups/proxzar.webp",
  "Qclairvoyance Quantum Labs Pvt Ltd": "/startups/quantum-labs.webp",
  "Quadric Information Technology Pvt Ltd": "/startups/quadricit.webp",
  Quipu: "/startups/quipu.webp",
  "Rava Digital Solutions Private Ltd": "/startups/rava-ai.webp",
  "ReNote AI Private Limited": "/startups/renote-ai.webp",
  "Revrr Technologies Pvt Ltd": "/startups/revrr.webp",
  "Salubrity Health": "/startups/salubrity-health.webp",
  "Set V Global Healthcare Technologies": "/startups/set-v-global.webp",
  "Shayr Omnichannel Pvt Ltd": "/startups/adya-ai.webp",
  "Smartail Private Limited": "/startups/smartail.webp",
  "SmartTrak AI Technologies Private Limited": "/startups/smarttrak-ai.webp",
  Sunfox: "/startups/sunfox.webp",
  "Supervised Learning AI Solutions OPC Pvt Ltd": "/startups/supervised-learning.webp",
  "Technocrats Horizons": "/startups/technocrats-horizons.webp",
  "Torqoise Technologies Private Limited": "/startups/torqoise.webp",
  "TrayamBhu Tech Solutions Private Limited": "/startups/trst01.webp",
  "Twilight IT Professionals Private Limited": "/startups/doctorite.webp",
  "Vaidya Megha": "/startups/vaidhyamegha.webp",
};

const startups: Startup[] = [
  {
    name: "DIBR Tech Private Limited",
    sector: "Deep Tech",
    description:
      "DIBR Tech develops AgentAnalytics.AI, an enterprise platform for searching business data and building AI workflows. WaveflowDB combines semantic and exact-match retrieval across sources such as documents, spreadsheets, and databases. Teams can query indexed material in plain language or with a SQL-like query language. Waveflow Studio provides a visual environment for designing and orchestrating workflows that use that data, with private and multi-cloud deployment options.",
    product: "AnalyticsGPt io",
    founder: "Ranjan Relan",
    businessModel: "B2B",
    subSector: "Data Operations / Analytics",
    website: "https://agentanalytics.ai/",
  },
  {
    name: "Drut Technologies",
    sector: "Deep Tech",
    description:
      "Drut Technologies, now operating as Corespan Systems, develops infrastructure that lets data centers pool and assign computing resources through software. Its DynamicXcelerator fabric and photonic components connect resources across systems using optical links. The product portfolio spans fabric interface cards, photonic resource units, and orchestration software for assembling and managing infrastructure for AI and other demanding workloads.",
    product: "Fabric Interface Cards (iFIC, tFIC), Photonic Resource Unit (PRU), Drut Software Platform (DSP)",
    founder: "Jitender Miglani",
    businessModel: "B2B",
    subSector: "IT Infrastructure",
    website: "https://drut.io/",
  },
  {
    name: "Deep Element Information Technologies Private Limited",
    sector: "Deep Tech",
    description:
      "Deep Element develops Tejas Vector Search for organizations that need to search large collections of vector embeddings. The engine is designed to control search infrastructure costs as indexes grow past 100 million records. Vector search lets applications retrieve items by similarity, supporting uses such as semantic search across large collections.",
    product: "Tejas Vector Search",
    founder: "Vishwajeet Singh",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://deepelement.ai/",
  },
  {
    name: "Deepnet Labs",
    sector: "Deep Tech",
    description:
      "Deepnet Labs develops DeepSearch, a conversational analytics platform that combines structured data with unstructured material. Users can ask questions in natural language and explore results through a dashboard. The platform pairs that interface with AI-assisted workflows so analysts and business teams can investigate questions spanning multiple sources.",
    product: "DeepSearch",
    founder: "Waeez Ahmed",
    businessModel: "B2B",
    website: "https://deepnetlabs.com/",
  },
  {
    name: "Giggr Technologies Private Limited",
    sector: "Enterprise Tech",
    description:
      "Giggr builds enterprise software for organizing work, people, and workplace resources around innovation and day-to-day operations. Its platform brings together data about talent, infrastructure, materials, and capital to help teams coordinate work across functions. Giggr also runs programs for developing and testing ideas, including hackathons and structured projects that take a proposal through to a proof of concept.",
    product: "Giggr",
    founder: "Siddharth Patel",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.giggr.app/",
  },
  {
    name: "Quipu",
    sector: "Deep Tech",
    description:
      "Quipu builds a data layer that gives business entities such as products, machines, or facilities a live state, a history of events, and relationships to other entities. Its knowledge twin combines an entity graph with a record of how the entity changes over time. Applications and AI agents can query that context to understand what happened, trace related events, and answer questions using enterprise data.",
    product: "Quipu",
    founder: "Naren Meadam",
    businessModel: "B2B",
    subSector: "Data Contextualisation",
    website: "http://www.thequipu.com/",
  },
  {
    name: "Ikonz Studios Private Limited",
    sector: "Deep Tech",
    description:
      "Ikonz develops AI-generated video and interactive digital experiences for creators, agencies, brands, and enterprises. Its video concept lets teams describe the content they want through a question-and-answer interface. Its broader work includes conversational agents, digital avatars, and holographic interfaces that can provide real-time assistance in settings such as customer service and education.",
    product: "Ikonz",
    founder: "Abhinav Varma",
    businessModel: "B2B",
    subSector: "Video Generation",
    website: "https://ikonz.club/",
  },
  {
    name: "Inception R & D Operations",
    sector: "Deep Tech",
    description:
      "Inception R & D Operations developed Bicycle to help e-commerce teams analyze operational data. It uses automated machine learning to surface insights and recommendations, with a built-in bot that makes results available conversationally. The product was designed to give teams timely feedback from their e-commerce data.",
    product: "Bicycle",
    founder: "Rajiv",
    businessModel: "B2B",
    subSector: "Data Analytics",
    website: "http://bicycleai.com",
  },
  {
    name: "NRI PelliGola",
    sector: "Consumer Tech",
    description:
      "NRI PelliGola is a web and mobile matchmaking service for people looking for an Indian arranged marriage. It uses AI to help users discover potential matches through the app, with a focus on the needs of the Indian diaspora.",
    product: "NRI PelliGola",
    founder: "Santosh Tandrothu",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://nripelligola.com/",
  },
  {
    name: "Meeami Technologies",
    sector: "Deep Tech",
    description:
      "Meeami Technologies builds audio processing tools for clearer conversations and more immersive sound. Its products address background noise, competing voices, acoustic echo, and speech dropouts. It also develops speaker identification and extraction, spatial audio, and beamforming for multi-microphone devices. The technology serves applications such as contact centers, consumer electronics, automotive audio, and communications software.",
    product: "MVNS",
    founder: "Naveen Krishna",
    businessModel: "B2B",
    subSector: "Audio",
    website: "https://www.meeamitech.com",
  },
  {
    name: "Meridian Data Labs",
    sector: "Deep Tech",
    description:
      "Meridian Data Labs helps organizations collect, manage, and analyze data from connected devices. Its work covers IoT data management, cloud migration, and analytics, including geospatial data. These services help teams bring sensor and operational data into environments where they can use it for monitoring and decisions.",
    founder: "Soma Sekhar Vedantam",
    businessModel: "B2G, B2B2C",
    subSector: "IoT, AI, Geospatial",
    website: "https://www.meridiandatalabs.com/",
  },
  {
    name: "Metabrix Labs",
    sector: "Deep Tech",
    description:
      "Metabrix Labs has worked on generating 3D representations of objects or people from a single 2D image or a text prompt. The technology has applications in game asset creation and virtual try-ons. The company currently showcases Ultron AI, a separate real-time experience that combines visual input with spoken interaction.",
    product: "Ultron AI",
    founder: "Pratik",
    businessModel: "B2B2C",
    subSector: "3D Image Generation",
    website: "https://metabrixlab.com/",
  },
  {
    name: "Pascalcase Software Private Limited",
    sector: "Deep Tech",
    description:
      "Pascalcase Software builds SaaS products that combine AI with Microsoft business and cloud tools. Its development work draws on Dynamics 365 for business applications, Power Platform for low-code development and automation, and Azure for cloud infrastructure. Pascalcase AI is the product listed for this entry.",
    product: "Pascalcase AI",
    founder: "Satish Reddy",
    businessModel: "B2B2C",
    subSector: "Image Generation",
    website: "https://pascalcase.ai/",
  },
  {
    name: "Predictml AIDATATech Pvt Ltd",
    sector: "Deep Tech",
    description:
      "PredictML develops a document chatbot suite that lets users upload files or connect other data sources and ask questions about the material. Its separate Interview Bot presents questions on a chosen subject and adjusts the difficulty in response to the user's answers. The two tools address document lookup and adaptive interview practice.",
    product: "Chatbots",
    founder: "Prabha Sunder",
    businessModel: "B2C",
    subSector: "RPA",
    website: "https://www.predict-ml.ai/",
  },
  {
    name: "Pushpaktech Private Limited",
    sector: "Deep Tech",
    description:
      "Pushpaktech builds AI video analytics for existing CCTV and video management systems. Its computer vision models detect and track objects and events in video feeds, with edge processing for applications that need quick alerts. Teams can use dashboards, reports, and workflow notifications for tasks such as workplace safety monitoring, people counting, and traffic management.",
    product: "Object Detection Platform",
    founder: "Raj Samala, Anurag",
    businessModel: "B2B",
    subSector: "Computer Vision",
    website: "https://www.pushpak.ai/",
  },
  {
    name: "Revrr Technologies Pvt Ltd",
    sector: "Deep Tech",
    description:
      "Revrr Technologies developed RevSec to help organizations monitor the use of generative AI across their systems. It gives teams visibility into language model activity and alerts them when its monitoring detects an issue. It also helps organizations discover shadow AI, such as tools used outside approved or inventoried workflows.",
    product: "RevSec",
    founder: "Jayanth Meka",
    businessModel: "B2B",
    subSector: "Security",
    website: "https://security.revrr.ai",
  },
  {
    name: "Setuserv Informatics Private Limited",
    sector: "Deep Tech",
    description:
      "Setuserv develops tools for extracting and analyzing information from documents and the web. Setubot answers questions using material such as PDFs, documents, and webpages. Webextract collects product reviews from e-commerce sites without requiring users to write scraping code. PharmaSignals monitors digital indicators relevant to the pharmaceutical industry through a dedicated analytics interface.",
    product: "Setu Bot, Pharma Signals, Web Extracts",
    founder: "Srikanth Reddy",
    subSector: "SaaS Platform",
    website: "https://www.setuserv.com",
  },
  {
    name: "Andromeida Maritime Solutions Private Limited",
    sector: "Deep Tech",
    description:
      "Andromeida Maritime Solutions develops autonomous underwater robots. Its Pool-Buddy robot is designed to clean swimming pools and incorporates nanomembranes for filtration and water treatment. The product combines underwater robotics with routine pool maintenance.",
    product: "Pool Buddy",
    founder: "Siddhant Bajpai, Thomas Kuruvila",
    subSector: "Robotics & Drones",
    website: "http://www.andromeida.com/",
  },
  {
    name: "OnFinance AI",
    sector: "Fin Tech",
    description:
      "OnFinance AI builds financial services software for banks, asset managers, brokers, and other regulated institutions. Its NeoGPT work focused on domain-specific copilots for tasks including equity research, credit underwriting, wealth advisory, and regulatory compliance. Its current ComplianceOS platform converts regulatory changes into obligations and tasks, connects them to policies, and helps compliance and audit teams assemble evidence. The company also offers tools for investigations and financial research.",
    product: "NeoGPT",
    founder: "Ashutosh",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "http://onfinance.ai/",
  },
  {
    name: "Devzery Technologies Pvt Ltd",
    sector: "Enterprise Tech",
    description:
      "Devzery helps software teams automate testing at the API level. Its workflow automates repetitive test runs so developers can check how services behave as code changes, flag defects before release, and reduce the amount of manual regression testing. The product is aimed at teams building and releasing API-driven software.",
    product: "Devzery",
    founder: "Hemnaa Subburaj",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://www.devzery.com",
  },
  {
    name: "Qclairvoyance Quantum Labs Pvt Ltd",
    sector: "Deep Tech",
    description:
      "Qclairvoyance develops applications for computing architectures beyond conventional semiconductor scaling, with a focus on quantum hardware. Its work explores how quantum systems can be used to run applications designed for these architectures. The directory identifies the product area as quantum applications.",
    product: "Quantum Application",
    founder: "Sai Shankar",
    businessModel: "B2B",
    subSector: "Bio Pharma",
    website: "https://qclairvoyance.com/",
  },
  {
    name: "Torqoise Technologies Private Limited",
    sector: "Enterprise Tech",
    description:
      "Torqoise builds an AI suite for hotels and tourism operators. Its tools help teams adjust prices using demand and seasonal patterns, review guest feedback, and automate parts of booking, advertising, and outreach. It also tracks the return on marketing activity and provides a way to assess environmental practices such as waste handling and emissions.",
    product: "Torqoise Agentic AI Suite for Hotels and Tourism",
    founder: "Kaustuv Basak",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://torqoise.com/",
  },
  {
    name: "Perceptyne Technologies Pvt Ltd",
    sector: "Manufacturing",
    description:
      "Perceptyne develops industrial robots for tasks such as assembly, packaging, and loading or unloading machines. Its dual-arm systems use visual and tactile sensing to handle objects, with articulated hands for manipulation. The company offers several robot configurations, including the pr-duo, for production workflows where a robot must work with varied parts or equipment.",
    product: "Dual Arm Robots",
    founder: "Jagga Raju",
    businessModel: "B2B",
    subSector: "Robotics & Drones",
    website: "https://www.perceptyne.com",
  },
  {
    name: "Agilean Solutions Private Limited",
    sector: "Enterprise Tech",
    description:
      "Agilean Solutions develops Acta AI, an assistant that turns meetings into notes, summaries, and action items. It captures conversations so participants can review decisions and follow-up tasks afterward. Its current offering also supports meeting transcription without requiring a separate notetaker bot to join the call.",
    product: "Acta AI",
    founder: "BKP Sarma",
    businessModel: "B2B",
    subSector: "Business Intelligence",
    website: "https://acta.ai",
  },
  {
    name: "ARVIS Digital Labs Private Limited",
    sector: "Enterprise Tech",
    description:
      "ARVIS Digital Labs builds AutomatR, a low-code platform for connecting applications and automating business processes. A natural-language design interface and prebuilt connectors help teams assemble multi-step workflows. Those workflows can move data among systems and reduce manual work such as copying records between applications.",
    product: "AutomatR",
    founder: "Venkateshwarlu Kakkireni",
    businessModel: "B2B",
    subSector: "Automated Programming",
    website: "https://automatr.tech/",
  },
  {
    name: "AppgoLive",
    sector: "Enterprise Tech",
    description:
      "AppgoLive developed UtilBox, a mobile platform that brings everyday digital utilities into one place. Its approach gives users a single entry point for accessing multiple tools and avoids requiring a separate installation for each supported utility.",
    product: "UtilBox",
    founder: "Shahshikanth Kulala",
    businessModel: "B2C",
    subSector: "IT Operations & Networking as a Service (NaaS)",
    website: "https://appgolive.io/",
  },
  {
    name: "Automaton AI Infosystem Private Limited",
    sector: "Enterprise Tech",
    description:
      "Automaton AI builds ADVIT Studio, a self-hosted, no-code platform for managing deep-learning and language-model development. Developers and data scientists can use it to label and manage datasets, train models, and serve them from one environment. Human reviewers can participate in automated workflows, giving research and engineering teams a way to inspect data and review work during development.",
    product: "ADVIT Studio",
    founder: "Bhushan Muthiyan",
    businessModel: "B2B",
    subSector: "Deployment Platform; Business Intelligence",
    website: "https://automatonai.com/",
  },
  {
    name: "Bizmorphic Research",
    sector: "Deep Tech",
    description:
      "Bizmorphic Research develops Wisemelon to help students and researchers find and review academic papers. Users can discover publications relevant to a topic and read AI-generated summaries to decide which papers warrant closer reading. The product focuses on the early stages of literature discovery and review.",
    product: "Wisemelon",
    founder: "Mayur",
    businessModel: "B2B2C",
    subSector: "LLM",
    website: "https://bizmorphic.com/",
  },
  {
    name: "Ciberts AI",
    sector: "Enterprise Tech",
    description:
      "Ciberts AI builds data bots that collect, clean, analyze, and visualize business information. The company describes applications in language processing, fraud detection, customer support, and social media analysis. Its Azure and AI services also include infrastructure security and extracting structured information from unstructured text.",
    product: "Cyber Security",
    founder: "Venkateswarulu Maddala",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://ciberts.ai/",
  },
  {
    name: "Digitalfabric Consulting Pvt Ltd",
    sector: "Enterprise Tech",
    description:
      "Digitalfabric Consulting advises organizations on enterprise governance, ICT service management, digital strategy, marketing transformation, and emerging technology. The firm works across the full course of a project, from researching and designing an initiative to developing the strategy and helping put it into practice. Its clients include large or fast-growing organizations with complex operations.",
    founder: "Ashwin Gaidhani",
    businessModel: "B2B",
    website: "https://digitalfabric.in/",
  },
  {
    name: "Etalogue Software Private Limited",
    sector: "Enterprise Tech",
    description:
      "Etalogue develops a work management platform that helps teams organize tasks and activities with less manual administration. It supports different kinds of work in a shared environment and uses AI to suggest recommendations and actions. The platform is intended for teams that want to manage work without creating a separate process for each activity.",
    product: "Etalogue",
    founder: "Shiva Rama Krishna Nyshadham",
    businessModel: "B2B2C",
    subSector: "Work Management",
    website: "https://www.etalogue.com/",
  },
  {
    name: "GenZ Technologies",
    sector: "Enterprise Tech",
    description:
      "GenZ Technologies develops eLLMo, a private language model that uses retrieval-augmented generation to answer questions from an organization's own unstructured data. It supports enterprise search, question answering, voice, and multiple languages. The platform can be integrated with existing systems and is designed for deployment on different infrastructure or delivery as a managed service.",
    product: "eLLMo",
    founder: "Karthik Upadrasta",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "http://genzers.ai/",
  },
  {
    name: "HyperleapAI",
    sector: "Marketing Tech",
    description:
      "HyperleapAI builds an AI front desk for small businesses. The agent uses a business's own content to answer inquiries on websites, WhatsApp, Instagram, and Facebook Messenger. It can ask follow-up questions to qualify leads, handle bookings when configured with a supported calendar, and send the business a summary for follow-up.",
    product: "HyperleapAI",
    founder: "Gopi Krishna",
    businessModel: "B2B",
    subSector: "Business Intelligence",
    website: "https://hyperleap.ai",
  },
  {
    name: "KISAI Technologies Private Limited",
    sector: "Enterprise Tech",
    description:
      "KISAI builds a platform for developing, deploying, and managing AI applications. Developers can access foundation models, train models, fine-tune open-source language models, and use tools for deterministic code generation. The company's current positioning emphasizes application development and operations for regulated industries.",
    product: "KIS.AI",
    founder: "Anand Prabhala",
    businessModel: "B2B",
    subSector: "ERP",
    website: "https://kis.ai",
  },
  {
    name: "LeverLattice Innovations Private Limited",
    sector: "Fin Tech",
    description:
      "LeverLattice Innovations develops Vishwa AI, a platform for credit and underwriting teams. It supports deal screening, due diligence, underwriting, and ongoing monitoring for lenders such as private credit funds, commercial banks, and real estate lenders. The company has also described earlier work on integrating AI into repetitive workflows for smaller businesses.",
    product: "Vishwai.Ai",
    founder: "Sai Sharan",
    businessModel: "B2C",
    subSector: "AI / ML",
    website: "https://vishwa.ai/",
  },
  {
    name: "Nostradamus Technologies Private Limited",
    sector: "Legal Tech",
    description:
      "Nostradamus Technologies develops Counsello AI, a legal research and drafting platform. Its tools combine search, summarization, and question answering to help users navigate legal material. Lawyers and other legal professionals can also use its drafting tools and assistants to prepare initial documents for review.",
    product: "Counsello AI",
    founder: "Mallikarjuna",
    businessModel: "B2C",
    subSector: "Legal",
    website: "http://counsello.ai/",
  },
  {
    name: "Quadric Information Technology Pvt Ltd",
    sector: "Enterprise Tech",
    description:
      "Quadric Information Technology develops Clo Fast to assist finance teams with reconciliation. Its machine-learning approach is designed to identify discrepancies between bank statements and internal records and suggest ways to investigate or resolve them. A conversational interface lets finance staff ask questions about specific reconciliation issues.",
    product: "Clo Fast",
    founder: "Raghu Ram",
    businessModel: "B2B",
    subSector: "ERP (Enterprise Resource Planning)",
    website: "https://quadricit.com/",
  },
  {
    name: "Rava Digital Solutions Private Ltd",
    sector: "Marketing Tech",
    description:
      "Rava Digital Solutions develops Rava AI, subscription software for go-to-market planning. It gives businesses an AI-assisted environment for developing their go-to-market strategy, with a focus on the work involved in taking products or services to market.",
    product: "Rava AI",
    founder: "Kiran Babu",
    businessModel: "B2B",
    subSector: "Marketing Tech",
    website: "https://rava.ai/",
  },
  {
    name: "Technocrats Horizons",
    sector: "Enterprise Tech",
    description:
      "Technocrats Horizons works on software for organizing internal resources, maintaining knowledge bases, and onboarding employees. These tools help teams centralize operating information and give new hires a consistent way to find materials and get started. The company also provides digital development and technology services.",
    founder: "Tarvinder Singh",
    businessModel: "B2B",
    subSector: "IT Services, B&FC, Home Care, Health Care, Education",
    website: "https://technocratshorizons.com/",
  },
  {
    name: "Flatmates",
    sector: "Consumer Tech",
    description:
      "Flatmates develops HomeMates AI, a matchmaking tool for people looking for someone to share a home with. It uses personal details and preferences to surface potential flatmates based on compatibility.",
    product: "HomeMates AI",
    founder: "Didigam Pavan",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://flatmates.nhancio.com/",
  },
  {
    name: "Shayr Omnichannel Pvt Ltd",
    sector: "Enterprise Tech",
    description:
      "Shayr Omnichannel develops Adya, a technology provider for India's Open Network for Digital Commerce, or ONDC. It helps enterprises launch applications that take part in the network in areas including retail, finance, logistics, and mobility. Its work covers applications for buyers and sellers as well as grievance handling and financial services.",
    product: "Adya",
    founder: "Shayak Muzmuder",
    businessModel: "B2B",
    subSector: "Retail Tech",
    website: "https://adya.ai/",
  },
  {
    name: "Makonis AI Solutions Pvt Ltd",
    sector: "Health Tech",
    description:
      "Makonis AI Solutions develops MakoPlus for clinical scheduling and documentation. The software helps doctors manage appointments, review patient complaints, and work with records from a tablet in clinical settings. Patients can access their health records digitally, while clinicians can use the same workflow to organize information from visits.",
    product: "Mako Plus",
    founder: "Krishna Samanth Lella",
    businessModel: "B2B",
    subSector: "Electronic Health Records",
    website: "http://www.makonis.ai/",
  },
  {
    name: "Monitra Healthcare Private Limited",
    sector: "Health Tech",
    description:
      "Monitra Healthcare develops upBeat for remote, continuous cardiac monitoring. Its Holter monitoring service records heart activity outside a clinic so clinicians can review patterns over an extended period. The company provides services for both patients and care teams using ambulatory cardiac monitoring.",
    product: "UpBeat",
    founder: "Aparna Bhogu, Ravi Bhogu",
    businessModel: "B2B",
    subSector: "Health Care",
    website: "http://www.monitrahealth.com/",
  },
  {
    name: "Salubrity Health",
    sector: "Health Tech",
    description:
      "Salubrity Health develops a wellness service focused on nutrition and hair care. Its Discord chatbot accepts food photos and uses them to provide nutrition insights. The service also brings together expert guidance and community support for people seeking to understand how their eating habits relate to hair wellness.",
    product: "Salubrity Health",
    founder: "K. Varun Kumar",
    businessModel: "B2B2C",
    subSector: "Wellness, Nutrition",
    website: "https://www.salubrityhealth.org/",
  },
  {
    name: "Set V Global Healthcare Technologies",
    sector: "Health Tech",
    description:
      "Set V Global Healthcare Technologies develops SETV.W AI, which is designed to work with existing medical imaging equipment. The software is intended to analyze imaging information in real time and support clinicians as they review results and consider treatment options. It is designed for use in existing radiology workflows.",
    product: "SETV",
    founder: "Vaibhav Ram",
    businessModel: "B2B2C",
    subSector: "Medical Devices & Equipment",
  },
  {
    name: "Twilight IT Professionals Private Limited",
    sector: "Health Tech",
    description:
      "Twilight IT Professionals develops Doctorite, a behavioral health product designed around the workflows of practicing clinicians. The company describes its approach as helping practitioners in different settings coordinate whole-person care while fitting into the processes they already use.",
    product: "Doctorite",
    founder: "Rajani Kasu",
    subSector: "Behavioural Health",
    website: "https://www.doctorite.co/",
  },
  {
    name: "Vaidya Megha",
    sector: "Health Tech",
    description:
      "Vaidya Megha develops healthcare technology for clinical research, diagnostics, and patient management. Its work combines cloud infrastructure, data tooling, and AI-enabled software tailored to healthcare organizations. The company describes operating in India and the United States and collaborating with hospitals, research institutions, and technology providers.",
    product: "BI Mrigator",
    founder: "Y. Gopi Chand",
    businessModel: "B2B2C",
    subSector: "IT Consultancy",
    website: "https://vaidhyamegha.com",
  },
  {
    name: "Sunfox",
    sector: "Health Tech",
    description:
      "Sunfox develops portable electrocardiogram devices for capturing heart rhythm readings outside a conventional clinic setup. Its pocket-sized approach is designed to make ECG recording more accessible for people and healthcare teams that need a compact device. The readings can support clinical assessment and follow-up.",
    founder: "Rajat Jain",
    businessModel: "B2C",
    subSector: "Medical Devices & Equipment",
    website: "https://sunfox.in/",
  },
  {
    name: "Devorks Solutions Pvt Ltd",
    sector: "HR Tech",
    description:
      "Devorks Solutions develops Spryple, a suite of HR, payroll, and field operations tools for small and midsize businesses. Spryple Lite covers mobile attendance, facial recognition, geofencing, and payroll. Spryple HR adds leave management and tools for the employee lifecycle from onboarding to separation. Spryple CRM supports field staff location, customer visit updates, payroll integration, and activity reporting.",
    product: "SprypleHR",
    founder: "Venkateswarlu Boora",
    businessModel: "B2B",
    subSector: "HRMS & CRM / AI-enabled Attendance & Payroll System / Field Force Management",
    website: "http://www.spryple.com/",
  },
  {
    name: "Loop Reality Private Limited",
    sector: "HR Tech",
    description:
      "Loop Reality develops Perspect AI for high-volume hiring. It uses game-based and video assessments to help employers evaluate candidates consistently at scale. Candidates can complete assessments on a mobile device without installing a dedicated app, and recruiting teams can use the results during screening.",
    product: "perspect.ai",
    founder: "Jignesh",
    businessModel: "B2B",
    subSector: "Hiring",
    website: "http://perspect.ai/",
  },
  {
    name: "NicheBrains India Private Limited",
    sector: "HR Tech",
    description:
      "NicheBrains connects small and midsize businesses with independent consultants, freelance specialists, and experienced executives. The platform helps companies find external expertise for specific business problems or growth projects, from advisory work to digital transformation.",
    product: "NicheBrains",
    founder: "Lakshmi Moorthy K",
    businessModel: "B2B",
    website: "https://www.nichebrains.ai/",
  },
  {
    name: "Providentia Labs Private Limited",
    sector: "HR Tech",
    description:
      "Providentia Labs develops AI.HYR for recruiting teams that need to identify and screen candidates. The platform supports resume screening and automated interviews, giving recruiters a way to review applicants before moving them to the next stage. Its tools are intended to support hiring workflows that handle many applications.",
    product: "AI.HYR",
    founder: "Nishtha Rohatgi",
    businessModel: "B2B",
    subSector: "Application Tracking System (ATS)",
    website: "https://aihyr.com/",
  },
  {
    name: "Hire plusplus",
    sector: "HR Tech",
    description:
      "Hire plusplus builds a cloud applicant tracking platform for technology recruitment. It helps teams aggregate applications, parse resumes, shortlist candidates, and check skills. Recruiters can also source candidates, run or track interviews and assessments, and use recruiting assistance to coordinate the process.",
    product: "Hire++",
    founder: "Piyush Raj Akhouri, Sravan Akhil Madira, Shobhit Prakash",
    businessModel: "B2B",
    subSector: "Application Tracking System (ATS)",
    website: "https://hireplusplus.com/",
  },
  {
    name: "Indo Euro Synchronisation Pvt Ltd",
    sector: "Ed Tech",
    description:
      "Indo Euro Synchronisation provides education and upskilling programs for students and for employees at startups and established companies. Its programs serve learners at different stages, from school-age participants to early-career professionals, and the organization also works on international education opportunities.",
    product: "AI School",
    founder: "Srinath Reddy Ganta",
    businessModel: "B2B, B2C",
    subSector: "Skilling",
    website: "https://indoeurosync.com/",
  },
  {
    name: "IL TalentFarm LLP",
    sector: "Ed Tech",
    description:
      "TalentFarm connects students with practical problems sourced from industry and mentors who help them work through those projects. Its platform examines how learners progress, using signals from their project work to offer timely recommendations and support. Employers can use the resulting evidence of learning behavior and problem-solving when evaluating candidates.",
    product: "Talent Farm",
    founder: "Sudarsan Thyagarajan",
    businessModel: "B2B2C",
    subSector: "Upskilling",
    website: "https://www.talentfarm.ai/",
  },
  {
    name: "Naavi",
    sector: "Ed Tech",
    description:
      "Naavi is a personalized education and career navigation platform. It uses information about education pathways and changes in the world of work to help users connect their interests with relevant institutions, industries, and career options. The platform is intended to help learners understand the steps between what they want to do and the opportunities available to them.",
    product: "Naavi Network",
    founder: "Aditya AS",
    businessModel: "B2B2C",
    subSector: "Employability",
    website: "https://naavi.network/info/",
  },
  {
    name: "Supervised Learning AI Solutions OPC Pvt Ltd",
    sector: "Ed Tech",
    description:
      "Supervised Learning began by teaching data science and developing talent for its own product teams. Alongside that education work, the company has described developing a data and AI product for content creators and social media influencers under the Avani.ai brand.",
    product: "Growngage / GuageEngage",
    founder: "Prudhvi P",
    businessModel: "B2C",
    subSector: "Upskilling",
    website: "https://supervisedlearning.com/",
  },
  {
    name: "90Heal",
    sector: "Ed Tech",
    description:
      "90Heal develops AI Success Coach, a mobile app for undergraduates preparing for campus placements. It offers mock interviews with feedback on communication and technical knowledge, guidance for academic projects, and tools for tracking progress. The broader program also includes student well-being check-ins, reports for participating colleges, and support through the Question, Persuade, Refer (QPR) training framework.",
    product: "90heal",
    founder: "Sumalatha Naredla",
    businessModel: "B2B2C",
    subSector: "Upskilling",
    website: "https://90heal.com/",
  },
  {
    name: "Smartail Private Limited",
    sector: "Ed Tech",
    description:
      "Smartail develops DeepGrade to help educators assess handwritten student work. Schools scan papers and associate them with students, then the platform extracts the handwriting, supports grading, and produces reports educators can review. The product covers subjects including English, science, social studies, and mathematics.",
    product: "Deepgrade",
    founder: "Aslam Sherieff Jahir Basha",
    businessModel: "B2B",
    website: "https://smartail.ai/",
  },
  {
    name: "August Devices India Private Limited",
    sector: "Manufacturing",
    description:
      "August Devices develops electronics and AI-enabled software for camera systems. Its work includes surveillance and conferencing cameras, with computer vision and image processing applied to captured video. The company also undertakes other electronics manufacturing and related software development.",
    product: "Alpha, Workspace",
    founder: "Surya Vamsi",
    businessModel: "B2B2C",
    subSector: "Computer Vision, Image Processing",
    website: "http://augusta.com/",
  },
  {
    name: "Deep Grid",
    sector: "Manufacturing",
    description:
      "Deep Grid develops domain-specific chips for edge computer vision and AI, including its DGRID system-on-chip. Its RadarGrid work uses non-contact sensing for predictive maintenance. That approach lets industrial teams monitor equipment without mounting conventional vibration sensors directly on the machinery.",
    product: "RadarGrid",
    founder: "Aravind Prasad",
    businessModel: "B2B",
    subSector: "Semiconductor",
    website: "https://deepgrid.in/",
  },
  {
    name: "Edgeble AI Technologies Private Limited",
    sector: "Manufacturing",
    description:
      "Edgeble AI Technologies develops hardware and software for running computer vision and physical AI on devices. Its work includes neural processing modules and accelerator hardware, along with a runtime designed to check and correct outputs on-device. These components are intended for applications that need local processing and timely decisions.",
    product: "Neural Compute Board",
    founder: "Jagannadha Sutradharudu Teki",
    businessModel: "B2B2C",
    subSector: "IT Infrastructure",
    website: "https://www.edgeble.ai/",
  },
  {
    name: "Vaow Energy Private Limited",
    sector: "Sustainability",
    description:
      "Vaow Energy develops predictive analytics for electric vehicle batteries. Its tools monitor battery health, assess risks, and forecast maintenance needs, helping operators plan service using information about battery condition.",
    product: "VAOW Vehicle Intelligence Platform",
    founder: "Kshitij Anilkumar",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://vaow.in/",
  },
  {
    name: "Coral Innovations Pvt Ltd",
    sector: "Sustainability",
    description:
      "Coral Innovations develops a utility billing platform that uses smartphone-based meter reading. It converts readings into billing information and gives utilities tools for issuing bills. The company also describes a consumer workflow for generating utility bills and examining usage for possible savings.",
    product: "Self Meter Read App",
    founder: "Sikernder Reddy",
    businessModel: "B2B",
    subSector: "Energy",
    website: "https://coralinnovations.in/",
  },
  {
    name: "Kaashyap Energy Infrastructures Private Limited",
    sector: "Sustainability",
    description:
      "Kaashyap Energy Infrastructures develops environmental and energy infrastructure. Its work includes water treatment and methane capture projects, helping organizations address requirements such as treating wastewater or collecting gas generated during operations.",
    founder: "Kiran KK",
    businessModel: "B2B",
    subSector: "Clean Tech",
    website: "https://kaashyapenvergy.com/",
  },
  {
    name: "Powerics Private Limited",
    sector: "Manufacturing",
    description:
      "Powerics builds compact chargers that use gallium nitride, or GaN, power components. Its portfolio includes a 65-watt charger designed for powering compatible phones, laptops, and other devices. Its design uses GaN to deliver higher power in a smaller form factor than conventional silicon-based designs.",
    product: "GAN Chargers",
    founder: "Sai Srinivas",
    businessModel: "B2C",
    subSector: "Energy",
    website: "https://powerics.in/",
  },
  {
    name: "ReNote AI Private Limited",
    sector: "Ed Tech",
    description:
      "ReNote AI develops reusable notebooks, a smart pen, and a companion app for working with handwritten notes. The tools capture notes from paper and convert handwriting into digital text that users can revisit without manually retyping it. The product line includes rBook notebooks and the rPen smart pen.",
    product: "Renote",
    founder: "Suman",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://renote.ai/",
  },
  {
    name: "SmartTrak AI Technologies Private Limited",
    sector: "Sustainability",
    description:
      "SmartTrak AI Technologies develops predictive maintenance software for solar power plants. It applies AI to equipment data to look for early signs of faults, helping operators decide what to inspect or service before problems interrupt generation.",
    product: "PowerOptix",
    founder: "Bhagawan Gnanapa",
    businessModel: "B2B",
    subSector: "Renewable (Energy)",
    website: "https://www.smarttrak.co/",
  },
  {
    name: "TrayamBhu Tech Solutions Private Limited",
    sector: "Sustainability",
    description:
      "TrayamBhu Tech Solutions develops TRST01 for tracking agricultural and other supply chains. It combines farm and supply-chain records with traceability tools, including blockchain-based records for following products such as seed and food through the chain. Its current offering supports deforestation-related compliance and sustainability reporting workflows.",
    product: "Trst01",
    founder: "Impan Prateek",
    businessModel: "B2B",
    subSector: "Climate Tech",
    website: "https://trst01.com/",
  },
  {
    name: "FIO Labs",
    sector: "Fin Tech",
    description:
      "FIO Labs developed SpendWise to help small and midsize businesses understand where their money goes. It analyzes expenses, compares patterns against industry context, and flags unusual spending for review. It also offers recommendations to help business owners investigate anomalies and identify opportunities to control costs.",
    product: "SpendWise",
    founder: "Sunayana Pulusani",
    businessModel: "B2B",
    subSector: "Governance / RegTech",
    website: "https://fiolabs.ai/",
  },
  {
    name: "Fracty Financial Solutions Private Limited",
    sector: "Fin Tech",
    description:
      "Fracty Financial Solutions developed a platform for buying and selling fractional interests in commercial real estate. It brings property offerings and brokerage participants into a single online workflow so investors can review and transact on a portion of an asset.",
    product: "Fracty",
    founder: "Praveen Gorakavi",
    businessModel: "B2C",
    subSector: "Crowdfunding",
    website: "http://www.fracty.in/",
  },
  {
    name: "ProFinTech Technologies Pvt Ltd",
    sector: "Fin Tech",
    description:
      "ProFinTech Technologies develops financing tools for businesses that need working capital or funding for growth. Its approach combines a marketplace with AI-assisted matching to help businesses find financing options suited to their operations and funding needs.",
    product: "Fintech",
    founder: "Amit Singh",
    businessModel: "B2B",
    subSector: "Credit / Loan",
    website: "http://profintech.in/",
  },
  {
    name: "Sunrisemitra Global Technologies",
    sector: "Fin Tech",
    description:
      "Sunrisemitra Global Technologies developed Sunrisemitra AEPS, a banking service that uses Aadhaar biometric authentication. Through local merchants acting as banking facilitators, customers can access services such as withdrawals, deposits, balance inquiries, transfers, and mini statements. The service is designed for communities where branches and ATMs are less accessible.",
    product: "Sunrisemitra AEPS",
    founder: "Sai Krishna Chanda",
    businessModel: "B2B2C",
    subSector: "Banking",
    website: "http://sunrisemitra.com/",
  },
  {
    name: "RXR Solutions Pvt Ltd",
    sector: "Fin Tech",
    description:
      "RXR Solutions operates fn7, an AI-assisted product development platform based in Hyderabad. Its Helix tool guides founders and teams through refining an idea and turning it into a clickable app prototype. The workflow helps teams make a concept concrete enough to share, test, and improve before committing to full development.",
    product: "fn7 Helix",
    founder: "Lakshmi NG",
    businessModel: "B2B",
    subSector: "Wealth Tech / Investment Tech; Credit / Lending",
    website: "https://fn7.io/",
  },
  {
    name: "Zenflow Systems Pvt Ltd",
    sector: "Fin Tech",
    description:
      "Zenflow Systems develops Toola for accounting firms that work with multiple clients. The platform uses an AI copilot to automate routine tasks and helps teams coordinate client accounting work across engagements.",
    product: "Toola",
    founder: "Manoj Raju Gokaraju",
    businessModel: "B2B",
    subSector: "Banking",
    website: "https://toola.finance/",
  },
  {
    name: "Advait Technology Labs Private Limited",
    sector: "Health Tech",
    description:
      "Advait Technology Labs has described funnelpad.ai, an AI tool for optimizing marketing funnels and personalizing customer experiences. The concept connects real-time data about customer interactions with a company data warehouse so different teams can use consistent information across channels. That data can then support tailored experiences at different stages of the customer journey.",
    product: "funnelpad.ai",
    founder: "Swaroop ESD",
    businessModel: "B2B",
    subSector: "Health Care",
    website: "https://advaitlabs.com/",
  },
  {
    name: "Eclatansys Information Private Limited",
    sector: "Marketing Tech",
    description:
      "Eclatansys has described an AI marketing suite for creating ads, analyzing campaign results, forecasting spend, and generating leads. It is designed to reduce manual campaign work and help teams compare performance using measures such as acquisition cost, return on ad spend, lead quality, and conversion rate.",
    product: "Eclatansys",
    founder: "Umapathi Sakirevupalle",
    businessModel: "B2B",
    subSector: "Marketing",
    website: "https://eclatansys.com/",
  },
  {
    name: "Piatrika Biosystems Pvt Ltd",
    sector: "Agri Tech",
    description:
      "Piatrika Biosystems builds data tools for agricultural research, commercial breeding, and field trials. Its work covers collecting, digitizing, storing, and analyzing agricultural data. It also provides bioinformatics, data science, and cloud infrastructure services so research and field teams can share and use results across projects.",
    product: "Piatrika",
    founder: "Phani Gopal Yarlagadda",
    businessModel: "B2C",
    subSector: "Food / Agriculture",
    website: "https://piatrika.com",
  },
  {
    name: "Jivica AI",
    sector: "Health Tech",
    description:
      "Jivica AI builds medical coding software focused on Hierarchical Condition Category (HCC) risk adjustment. Its platform applies AI to clinical records to identify coding candidates and prepare results for review and audit workflows. It supports organizations that need to process large volumes of clinical charts systematically.",
    product: "Jivica",
    founder: "Anand Pavan Mandala",
    businessModel: "B2B",
    subSector: "Electronic Health Records",
    website: "https://jivica.ai/",
  },
  {
    name: "Leeza App",
    sector: "Health Tech",
    description:
      "Leeza provides tools for people exploring autism and for families looking for support. Its services include separate assessment pathways for adults and children, resources for caregivers, and help finding a specialist. The app also describes therapy support and caregiver training.",
    product: "Leeza.app",
    founder: "Mohammed Ibrahim Raza",
    businessModel: "B2C",
    subSector: "Diagnostics",
    website: "https://leeza.app/",
  },
  {
    name: "Ace Foundation – HearSight Audio Vision",
    sector: "Health Tech",
    description:
      "HearSight Audio Vision develops an assistive wearable for people who are blind or have low vision. It uses AI to identify objects, recognize text, and respond to voice commands to support everyday activities. The device is designed to provide core assistance when an internet connection is unavailable.",
    product: "HearSight",
    founder: "SV Krishnan",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.acesocial.org/",
  },
  {
    name: "Nagent.AI",
    sector: "Deep Tech",
    description:
      "Nagent builds AI agents that can work together on business growth and customer-facing tasks. The platform organizes agents around functions such as marketing and responding to customer conversations, with different roles coordinating across a shared workflow. Its approach is intended to let teams assign recurring tasks to specialized agents.",
    product: "Nagent.AI",
    founder: "Pratap Behera",
    businessModel: "B2B",
    subSector: "Agentic AI",
    website: "https://nagent.ai",
  },
  {
    name: "Threel Technologies Private Limited",
    sector: "Real Estate",
    description:
      "Threel Technologies develops Lokation.in to help retailers find sites and move through the process of leasing commercial space. The application focuses on location discovery and the steps involved in coordinating a lease at scale. The company described AI-assisted site selection as part of its planned feature set.",
    product: "Lokation.in",
    founder: "Raghuram Pillarisetty",
    businessModel: "B2B",
    subSector: "Real Estate",
    website: "http://www.lokation.in/",
  },
  {
    name: "Proxzar IT Automation",
    sector: "Deep Tech",
    description:
      "Proxzar began as an AWS-based platform for businesses to create AI representatives of domain experts. It later added deep-learning and generative AI capabilities and expanded into custom model development. The company now describes its services as private AI solutions, including selecting and adapting technology for enterprise use cases.",
    product: "Proxzar.ai",
    founder: "Srikanth Thirumalasetti",
    businessModel: "B2B",
    subSector: "NLP",
    website: "https://proxzar.ai",
  },
  {
    name: "Edutechex",
    sector: "Ed Tech",
    description:
      "Edutechex develops Naavi Network to help users navigate education and career choices. It brings together information about learning paths, institutions, industries, and roles so users can explore options connected to their interests. The platform is designed to help learners plan the steps from education to work as the labor market changes.",
    product: "NAAVI NETWORK",
    founder: "Ram K Aluru",
    businessModel: "B2B2C",
    subSector: "AI / ML",
    website: "https://www.edutechex.com",
  },
  {
    name: "Groat.io",
    sector: "Ed Tech",
    description:
      "Groat.io began with an education product that turned textbooks into audio lessons and used a chatbot to answer students' questions. Its current site focuses on teaching formal verification with Lean. Developers and students can work through guided courses and interactive proofs and get feedback from an AI tutor.",
    product: "Groat.io",
    founder: "Sanket Sharma",
    businessModel: "B2C",
    subSector: "K-1 to K-12",
    website: "http://groat.io/",
  },
  {
    name: "PeoplePilot",
    sector: "HR Tech",
    description:
      "PeoplePilot builds a people analytics platform for HR teams. It combines employee surveys and sentiment analysis with learning management, candidate tools, and organizational reporting. Teams can review survey responses, identify workforce trends, and use the results to guide follow-up actions across recruiting, learning, and employee engagement.",
    product: "Insights Generator",
    founder: "Vamshi Chinda",
    businessModel: "B2B",
    subSector: "Employee Engagement",
    website: "https://www.peoplepilot.io/",
  },
  {
    name: "Futurus FinACE",
    sector: "Fin Tech",
    description:
      "Futurus FinACE builds FinACEverse, a suite for accounting, tax, audit, and advisory teams. The tools cover bookkeeping support, workflow automation, process analysis, and AI-assisted research. Teams can use the software to coordinate repeatable finance work, review relevant information, and retain evidence as work moves between people and tools.",
    product: "Fin(Ai)d",
    founder: "Deepthi Bobba",
    businessModel: "B2B",
    subSector: "AI / ML",
    website: "https://finaceverse.io/",
  },
  {
    name: "Legal Byte",
    sector: "Legal Tech",
    description:
      "Legal Byte helps property buyers and businesses in Bengaluru review documents before a transaction. Its AI-assisted workflow reads material such as title records, encumbrance certificates, and approvals, and a lawyer reviews the findings. Reports highlight issues such as missing records or breaks in the ownership chain and identify items that need further checking before purchase.",
    product: "Legal Byte",
    founder: "Rajat R Achar",
    businessModel: "B2B",
    subSector: "Legal Tech",
    website: "https://www.legalbyte.ai/",
  },
];

type Tab = "Startups" | "Advertise";

const PAGE_SIZE = 6;

type StartupFilter = { sector: Sector; subsector?: string };

function getSubsectors(startup: Startup) {
  return startup.subSector?.split(";").map((label) => label.trim()) ?? [];
}

const subsectorsBySector = new Map(
  sectors.map((sector) => [
    sector,
    [...new Set(startups.filter((startup) => startup.sector === sector).flatMap(getSubsectors))]
      .sort((a, b) => a.localeCompare(b)),
  ]),
);

function MarketplaceFilter({
  filter,
  onChange,
}: {
  filter: StartupFilter | null;
  onChange: (filter: StartupFilter | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [browsedSector, setBrowsedSector] = useState<Sector>(filter?.sector ?? sectors[0]);

  function applyFilter(next: StartupFilter | null) {
    onChange(next);
    setOpen(false);
  }

  function optionClass(selected: boolean) {
    return selected
      ? "bg-accent font-medium text-accent-foreground"
      : "text-foreground hover:bg-accent/60";
  }

  const options = subsectorsBySector.get(browsedSector) ?? [];

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setBrowsedSector(filter?.sector ?? sectors[0]);
        setOpen(next);
      }}
    >
      <PopoverTrigger className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-foreground/15 bg-background px-4 text-sm font-medium hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2">
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        Filter
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        aria-label="Filter startups by sector"
        className="flex max-h-[min(33rem,var(--radix-popover-content-available-height))] w-[min(42rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-foreground/10 p-0 shadow-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-foreground/10 px-5 py-3">
          <h2 className="text-sm font-semibold">Filter by sector</h2>
          <button
            type="button"
            className="rounded-sm text-sm font-medium underline underline-offset-4 disabled:opacity-40"
            onClick={() => applyFilter(null)}
            disabled={!filter}
          >
            Clear filter
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col sm:grid sm:grid-cols-[11rem_minmax(0,1fr)]">
          <div className="border-b border-foreground/10 p-3 sm:hidden">
            <label className="block text-xs font-medium text-muted-foreground" htmlFor="marketplace-sector">
              Sector
            </label>
            <select
              id="marketplace-sector"
              value={browsedSector}
              onChange={(event) => {
                const sector = sectors.find((item) => item === event.target.value);
                if (sector) setBrowsedSector(sector);
              }}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm"
            >
              {sectors.map((sector) => <option key={sector}>{sector}</option>)}
            </select>
          </div>
          <div className="hidden overflow-y-auto border-r border-foreground/10 bg-muted/40 p-2 sm:block" aria-label="Sectors" role="group">
            {sectors.map((sector) => (
              <button
                key={sector}
                type="button"
                aria-pressed={browsedSector === sector}
                onClick={() => setBrowsedSector(sector)}
                className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${optionClass(browsedSector === sector)}`}
              >
                {sector}
              </button>
            ))}
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-5">
            <h3 className="px-2 pb-2 text-base font-semibold">{browsedSector}</h3>
            <div className="grid items-start gap-1 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={filter?.sector === browsedSector && !filter.subsector}
                onClick={() => applyFilter({ sector: browsedSector })}
                className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm sm:col-span-2 ${optionClass(filter?.sector === browsedSector && !filter.subsector)}`}
              >
                All {browsedSector}
                {filter?.sector === browsedSector && !filter.subsector && <Check className="size-4 shrink-0" aria-hidden="true" />}
              </button>
              {options.map((subsector) => {
                const selected = filter?.sector === browsedSector && filter.subsector === subsector;
                return (
                  <button
                    key={subsector}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => applyFilter({ sector: browsedSector, subsector })}
                    className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm ${optionClass(selected)}`}
                  >
                    {subsector}
                    {selected && <Check className="size-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function StartupDirectory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StartupFilter | null>(null);
  const [tab, setTab] = useState<Tab>("Startups");
  const [page, setPage] = useState(1);
  const [activeStartup, setActiveStartup] = useState<Startup | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const subSectorQuery = q.replace(/\s*\/\s*/g, "/");
    const list = startups.filter((startup) => {
      if (filter && startup.sector !== filter.sector) return false;
      if (filter?.subsector && !getSubsectors(startup).includes(filter.subsector)) return false;
      return !q ||
        startup.name.toLowerCase().includes(q) ||
        startup.sector.toLowerCase().includes(q) ||
        startup.subSector?.toLowerCase().replace(/\s*\/\s*/g, "/").includes(subSectorQuery) ||
        startup.description?.toLowerCase().includes(q);
    });
    return list.sort((a, b) => {
      const aHas = startupLogos[a.name] ? 1 : 0;
      const bHas = startupLogos[b.name] ? 1 : 0;
      return bHas - aHas;
    });
  }, [filter, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleFilterChange(value: StartupFilter | null) {
    setFilter(value);
    setPage(1);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-1">
          {(["Startups", "Advertise"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                tab === t
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Startups" && (
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <MarketplaceFilter filter={filter} onChange={handleFilterChange} />
            <div className="relative min-w-0 flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
              <input
                type="text"
                aria-label="Search startups"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search startups…"
                className="w-full h-11 pl-11 pr-4 rounded-full border border-foreground/15 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
              />
            </div>
          </div>
        )}
      </div>

      {tab === "Startups" ? (
        <>
          {filter && (
            <button
              type="button"
              aria-label="Remove sector filter"
              onClick={() => handleFilterChange(null)}
              className="-mt-6 mb-4 inline-flex max-w-full items-center gap-2 rounded-full bg-accent px-3 py-2 text-left text-sm text-accent-foreground hover:bg-muted"
            >
              {filter.sector}{filter.subsector && ` / ${filter.subsector}`}
              <X className="size-4 shrink-0" aria-hidden="true" />
            </button>
          )}
          <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((startup) => (
              <button
                key={startup.name}
                onClick={() => setActiveStartup(startup)}
                className="bg-background p-8 group hover:bg-foreground/[0.02] transition-colors flex flex-col text-left"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                    {startupLogos[startup.name] ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={startupLogos[startup.name]}
                        alt={startup.name}
                        className="w-full h-full object-contain p-1.5"
                      />
                    ) : (
                      <span className="font-display text-lg">{startup.name.charAt(0)}</span>
                    )}
                  </div>
                  {startup.subSector && (
                    <span className="min-w-0 break-words font-mono text-xs leading-relaxed text-muted-foreground">
                      {startup.subSector}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl mb-3">{startup.name}</h2>
                {startup.description && (
                  <p className="line-clamp-4 text-sm text-muted-foreground leading-relaxed">
                    {startup.description}
                  </p>
                )}
                <span className="mt-auto pt-5 text-xs font-medium text-foreground/60 group-hover:text-foreground transition-colors">
                  View details →
                </span>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-16">
              No startups match your current search and filters.
            </p>
          )}

          {pageCount > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 h-9 rounded-full text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                    n === currentPage
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={currentPage === pageCount}
                className="px-3 h-9 rounded-full text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Next
              </button>
            </div>
          )}

          <p className="mt-6 text-sm text-muted-foreground text-center" role="status">
            Showing {paginated.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–
            {(currentPage - 1) * PAGE_SIZE + paginated.length} of {filtered.length} startups
            across the TG MATH Marketplace.
          </p>
        </>
      ) : (
        <div className="border border-foreground/10 p-10 lg:p-16 text-center">
          <h3 className="font-display text-2xl mb-3">Advertise on the marketplace</h3>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Reach founders, mentors, and investors across the TG MATH ecosystem. Get in touch to list
            your startup or feature your product in the marketplace.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors mt-8"
          >
            Get in touch
          </a>
        </div>
      )}

      {activeStartup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-foreground/40 backdrop-blur-sm"
          onClick={() => setActiveStartup(null)}
        >
          <div
            className="relative bg-background w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 lg:p-10 border border-foreground/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveStartup(null)}
              aria-label="Close"
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-xl flex items-center justify-center p-2 mb-4">
              {startupLogos[activeStartup.name] ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={startupLogos[activeStartup.name]}
                  alt={activeStartup.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="font-display text-xl">{activeStartup.name.charAt(0)}</span>
              )}
            </div>
            <h2 className="font-display text-2xl lg:text-3xl mt-3 pr-8">
              {activeStartup.name}
            </h2>

            {activeStartup.description && (
              <p className="text-sm text-muted-foreground leading-relaxed mt-5">
                {activeStartup.description}
              </p>
            )}

            {(activeStartup.product ||
              activeStartup.founder ||
              activeStartup.businessModel ||
              activeStartup.subSector ||
              activeStartup.website) && (
              <dl className="mt-6 pt-6 border-t border-foreground/10 grid grid-cols-2 gap-x-6 gap-y-4">
                {activeStartup.product && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Product
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.product}</dd>
                  </div>
                )}
                {activeStartup.founder && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Founder
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.founder}</dd>
                  </div>
                )}
                {activeStartup.businessModel && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Business model
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.businessModel}</dd>
                  </div>
                )}
                {activeStartup.subSector && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Subsector
                    </dt>
                    <dd className="text-sm mt-1">{activeStartup.subSector}</dd>
                  </div>
                )}
                {activeStartup.website && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
                      Website
                    </dt>
                    <dd className="text-sm mt-1">
                      <a
                        href={activeStartup.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        {activeStartup.website.replace(/^https?:\/\//, "")}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
