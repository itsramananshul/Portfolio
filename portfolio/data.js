// Content preserved from the original portfolio.
const PROJECTS = {
  aria: {
    num:'TRACK 01 · PERSONAL AI OPERATING SYSTEM', title:'ARIA: Personal AI Operating System',
    oneliner:`<b>An independently engineered personal AI system with persistent memory, more than 150 tools, supervised execution and interfaces across messaging, web, voice and wearable hardware.</b> Built to preserve context across the tools I use every day and turn requests into controlled, verifiable actions.`,
    tags:['Node.js','TypeScript','Python','PostgreSQL','Supabase','Qdrant','Docker','Coolify','Electron','ESP-IDF','MCP'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted an assistant that could carry context across conversations and applications instead of making me explain the same information repeatedly. That led me to build a shared memory and execution system capable of operating across the services I already use.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Engineered a persistent memory architecture with hybrid search across a knowledge vault of more than 1,000 notes, conversation history, dated facts and relationship context. Users can review and control remembered information.</li>
        <li>Integrated more than 150 tools for research, communication, scheduling, file operations and delegated computing, with deterministic approval gates for sensitive actions and isolation between personal and group conversations.</li>
        <li>Developed an always-on execution environment for lengthy research, coding and browser tasks, with durable job state, progress reporting, scheduling, cancellation and recovery.</li>
        <li>Built interfaces across Telegram, Discord, web, Siri, live voice and custom ESP32 wearable hardware, including wake word detection, camera integration and interruptible speech.</li>
        <li>Released Aria OS for Windows and macOS. Maintained 107 test, probe and simulation suites across the ARIA system.</li>
      </ul>
      <h4>Stack</h4>
      <p class="stack-line">Node.js · TypeScript · Python · PostgreSQL · Supabase · Qdrant · Docker · Coolify · Electron · ESP-IDF · MCP</p>`,
    links:[
      {label:'Project website ↗', url:'https://aria.anshulraman.com/', primary:true},
      {label:'Desktop releases ↗', url:'https://github.com/itsramananshul/aria-os-releases'},
      {label:'Wearable firmware ↗', url:'https://github.com/itsramananshul/ARIA-WatcherFirmware'},
      {label:'Wearable web console ↗', url:'https://github.com/itsramananshul/ARIA-WatcherWeb'}
    ]
  },
  roo: {
    num:'TRACK 02 · AI BROWSER', title:'Roo: The AI Browser',
    oneliner:`<b>A free, open-source web browser with an AI agent built in.</b> Tell the agent in the side panel what you need and it does the work in your browser, running on the AI you already pay for instead of locking you into its own plan.`,
    tags:['Chromium','TypeScript','React','Bun','MCP','Open Source'],
    body:`
      <h4>Why I built it</h4>
      <p>AI browsers usually tie you to their own model and their own subscription. I wanted a complete browser whose agent could run on whatever AI I already use: a coding agent I already pay for, my own API keys, or a model running entirely on my machine.</p>
      <h4>What it does</h4>
      <p><b>The agent does the work.</b> Tell the agent in the side panel what you need and it reads the page you're on, clicks, fills things in and hands back the result, using 47 browser tools. Here it books a hotel while the side panel shows each step.</p>
      <img class="case-shot" src="assets/project-previews/roo/01-agent-at-work.webp" alt="Roo promotional image: the agent books a hotel while the side panel shows each step" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Bring your own AI.</b> Roo runs on the AI you already pay for instead of its own plan: coding agents such as Claude Code, Codex and OpenCode signed in with your own subscription, your own API keys for OpenAI, Anthropic and Gemini, or fully local models through Ollama.</p>
      <img class="case-shot" src="assets/project-previews/roo/02-bring-your-own-ai.webp" alt="Roo promotional image: choosing Claude Code, Codex, OpenCode or your own OpenAI, Anthropic, Gemini or Ollama key" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Work that runs on its own.</b> Scheduled tasks run on their own with retries and show what changed since the last run, and page watches tell you when a page you care about changes.</p>
      <img class="case-shot" src="assets/project-previews/roo/03-schedules-and-watches.webp" alt="Roo promotional image: scheduled tasks and page watches" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Move in from another browser.</b> Import bookmarks, history and passwords from Chrome, Edge, Brave and more. Everything is read and decrypted on your own computer.</p>
      <img class="case-shot" src="assets/project-previews/roo/04-import-from-another-browser.webp" alt="Roo promotional image: importing from another browser" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Talk to it.</b> Hold the voice key (Right Option on Mac) and speak. Transcription runs on your device, with macOS speech on Mac and whisper.cpp on Windows.</p>
      <img class="case-shot" src="assets/project-previews/roo/05-voice.webp" alt="Roo promotional image: voice input" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>A home page built for the agent.</b> Every new tab opens to a page where you pick a provider or agent and start a task, with your recent sites and the results of scheduled tasks alongside.</p>
      <img class="case-shot" src="assets/project-previews/roo/06-new-home-page.webp" alt="Roo promotional image: the new tab home page" width="1440" height="810" loading="lazy" decoding="async">
      <h4>Under the hood</h4>
      <ul>
        <li>Built on a custom Chromium build, compiled from source, and shipped as a desktop browser for macOS and Windows, with tabs, sign-ins, extensions and history working the way you expect.</li>
        <li>Verified in-app updates from GitHub Releases: an installer is refused unless its SHA-256 matches. Conversations, memory and keys stay in a local database, with no Roo account.</li>
      </ul>
      <h4>Stack</h4>
      <p class="stack-line">Chromium (custom build) · TypeScript · React · Bun</p>`,
    links:[
      {label:'Website ↗', url:'https://roo.anshullabs.com/', primary:true},
      {label:'Download ↗', url:'https://github.com/itsramananshul/Roo/releases/latest'},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/Roo'}
    ]
  },
  chalk: {
    num:'TRACK 03 · INTERACTIVE STEM LEARNING', title:'Chalk: Interactive STEM Notebook',
    oneliner:`<b>An interactive STEM notebook that turns mathematics, physics and chemistry questions into worked derivations, adjustable 3D simulations and narrated explanations.</b> Change a variable and explore how the underlying model responds.`,
    tags:['TypeScript','Next.js','React','Three.js','mathjs','KaTeX','Gemini','Supabase','Vercel','Python','FFmpeg'],
    body:`
      <h4>Why we built it</h4>
      <p>Understanding an equation does not always mean being able to visualize the system it describes. Physics I made that gap especially apparent. Chalk was built to connect a written solution with a model that students can manipulate, helping them investigate the relationship between the calculation and the physical behavior.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Built a notebook workflow that accepts typed or photographed questions and preserves the original problem, worked solution and interactive visualization together.</li>
        <li>Developed a structured simulation representation interpreted by a fixed renderer, with validation for mathematical expressions, object references and numerical consistency. The browser recalculates supported expressions when students change variables.</li>
        <li>Integrated derivation highlighting, animation playback, variable controls, camera navigation and saved simulation versions.</li>
        <li>Added narrated explanation video generation with background rendering and authenticated cloud storage, making completed explanations available for replay and download.</li>
        <li>Built ten physics examples and a test suite of 146 cases. These checks support software consistency but do not guarantee scientific correctness for every generated answer.</li>
      </ul>
      <h4>Recognition</h4>
      <p>Best Use of the Google Gemini API, HackNite 2026. Built with Jayrajsinh Gohil.</p>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · Next.js · React · Three.js · mathjs · KaTeX · Gemini · Supabase · Vercel · Python · FFmpeg</p>`,
    links:[
      {label:'View live ↗', url:'https://chalk.anshulraman.com/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/hacknite-2026'},
      {label:'Devpost ↗', url:'https://devpost.com/software/chalk-zpiojr'},
      {label:'Official award ↗', url:'https://www.mlh.com/events/hacknite/submissions'}
    ]
  },
  gaslight: {
    num:'TRACK 04 · GEOSPATIAL SYSTEMS AND DISASTER RESPONSE', title:'Gaslight Maps: Evidence-Aware Disaster Mapping',
    oneliner:`<b>A disaster response mapping prototype combining aerial surveys, field observations and evidence-aware walking directions.</b> Built web and native iPhone experiences that communicate where passage has been reported open, blocked or remains uncertain.`,
    tags:['Next.js','TypeScript','SwiftUI','MapLibre','OpenStreetMap','GeoTIFF','NodeODM','SQLite','Graphology','Vultr','Docker'],
    body:`
      <h4>Why we built it</h4>
      <p>After a disaster, the street network on a conventional map may no longer describe the routes people can actually use. Reports from people on the ground and aerial imagery can reveal changing conditions, but those observations need to be connected to specific locations before they can inform a navigation decision.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Led development of the web and iOS applications, including incident creation, field reporting, aerial imagery uploads and shared incident data.</li>
        <li>Integrated OpenStreetMap geometry and georeferenced imagery. The aerial processing workflow assembled an 18-photo drone survey into a map overlay using NodeODM on Vultr.</li>
        <li>Developed evidence-aware routing over passages reported open, excluding blocked, hazardous, disputed and unverified segments within incidents. The prototype can return a partial route or no route when available evidence is insufficient.</li>
        <li>Connected native field reporting to the same incident backend as the web experience, with separate reporting and verification roles and an observation history.</li>
        <li>Tested the Cincinnati example from imagery upload through rerouting around a reported closure. The project remains a prototype; emergency deployment requires further validation with responders.</li>
      </ul>
      <h4>Recognition</h4>
      <p>MLH Best Use of Vultr, MakeUC 2026. Team project; my personal contribution is described above.</p>
      <h4>Stack</h4>
      <p class="stack-line">Next.js · TypeScript · SwiftUI · MapLibre · OpenStreetMap · GeoTIFF · NodeODM · SQLite · Graphology · Vultr · Docker</p>`,
    links:[
      {label:'View live ↗', url:'https://yourmapisgaslightingyou.us/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/MakeUC-2026'},
      {label:'Devpost ↗', url:'https://devpost.com/software/my-lawer'},
      {label:'Event ↗', url:'https://makeuc-2026-30884.devpost.com/'}
    ]
  },
  allcode: {
    num:'TRACK 05 · DEVELOPER TOOLING', title:'AllCode: One Task, Any Coding Agent',
    oneliner:`<b>A terminal workspace that carries a coding conversation across installed agents</b> without forcing developers to restart a task when a model, session or usage limit changes.`,
    tags:['TypeScript','Node.js','node-pty','MCP','Vitest','Open Source'],
    body:`
      <video class="case-film" controls playsinline preload="metadata" poster="assets/allcode-launch-light-poster.jpg" aria-label="AllCode launch film">
        <source src="assets/allcode-launch-light.mp4" type="video/mp4">
      </video>
      <h4>Why I built it</h4>
      <p>Development tools often keep their own separate conversation state. Switching to another tool can mean losing context, reproducing decisions and explaining work that has already been completed. AllCode addresses that problem at the workspace level.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Engineered a unified terminal workspace supporting Claude Code, OpenCode, Codex, Hermes and extensible adapters, while preserving each tool's native sessions and settings.</li>
        <li>Implemented controlled context handoff through per-agent delivery cursors, bounded transcript transfer and persistent shared session state.</li>
        <li>Added task delegation through MCP, model and permission selection, approval review, and update-safe adapter extensions.</li>
        <li>Maintained a versioned MIT-licensed CLI with automated checks.</li>
      </ul>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · Node.js · node-pty · MCP · Vitest</p>`,
    links:[
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/allcode', primary:true},
      {label:'Watch film ↗', url:'assets/allcode-launch-light.mp4'}
    ]
  },
  voxvitals: {
    num:'06 · CLINICAL TRIAL MONITORING', title:'VoxVitals: Clinical Trial Monitoring',
    oneliner:`<b>A clinical trial monitoring prototype combining voice check-ins, physiological sensing demonstrations, structured risk insights and role-specific clinical workspaces.</b> Designed to reduce the effort of reporting symptoms and help research teams review incoming information.`,
    tags:['Next.js','React','TypeScript','Supabase','Gemini','ElevenLabs','Presage SDK'],
    body:`
      <h4>Why we built it</h4>
      <p>Clinical trial participants can experience symptoms or medication difficulties between scheduled appointments. Conventional reporting can be burdensome, while research teams need a manageable way to identify changes requiring attention. VoxVitals explored how voice reporting and organized clinical information could reduce that gap.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Led full-stack development of the prototype with a team at RevolutionUC, combining conversational patient reporting, physiological sensing demonstrations and patient, clinician and lead-clinician dashboards.</li>
        <li>Integrated speech processing, structured symptom extraction, risk prioritization, medication information and role-specific messaging.</li>
        <li>Developed a review workflow with patient timelines and simulated clinical scenarios. In project demonstrations, reporting time fell from ten minutes to under 90 seconds and review time from eight minutes to under 60 seconds. These are demonstration measurements, not clinical outcome evidence.</li>
        <li>Implemented authentication, data access controls, fallback mechanisms and coordinated alerts across the clinical workspaces.</li>
      </ul>
      <h4>Recognition</h4>
      <p>3rd Place, Medpace Sponsor Challenge; MLH Best Use of Presage API; Handshake AI Showcase selection. A hackathon prototype, not clinically validated or medically approved.</p>
      <h4>Stack</h4>
      <p class="stack-line">Next.js · React · TypeScript · Supabase · Gemini · ElevenLabs · Presage SDK</p>`,
    links:[
      {label:'View live ↗', url:'https://voxvitals.anshulraman.tech/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/Revlu-hackathon'},
      {label:'Devpost ↗', url:'https://devpost.com/software/voxvitals'}
    ]
  },
  healthgps: {
    num:'07 · DIGITAL HEALTH', title:'HealthGPS: Pediatric Home Monitoring',
    oneliner:`<b>A pediatric home monitoring prototype that converts voice-based symptom reports into structured information, symptom trends and prioritized alerts for clinician review.</b>`,
    tags:['Next.js','TypeScript','Supabase','Gemini','ElevenLabs'],
    body:`
      <h4>Why I worked on it</h4>
      <p>Home monitoring presents a different challenge from an in-person appointment: patients and families need an accessible way to report changes, while clinicians need a clear picture of what has happened between visits.</p>
      <h4>Case study</h4>
      <p>Re-engineered clinical monitoring workflows for pediatric home use, including a patient reporting interface, structured symptom analysis, clinician review queues, historical trends and separate patient and clinical workspaces. Built for the Cincinnati Children's and Cintrifuse Digital Health Hackathon, November 2026. Prototype only, not clinically validated.</p>
      <h4>Stack</h4>
      <p class="stack-line">Next.js · TypeScript · Supabase · Gemini · ElevenLabs</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/Centrifuse-Hackathon', primary:true}]
  },
  atlas: {
    num:'08 · IDENTITY AND ACCESS MANAGEMENT', title:'ATLAS: Identity and Access Platform',
    oneliner:`<b>Engineered and deployed a centralized identity platform connecting seven applications through a shared sign-in experience and scoped access controls.</b>`,
    tags:['authentik','OAuth2/OIDC','SAML','Python','MCP','Docker','Coolify'],
    body:`
      <h4>Why I built it</h4>
      <p>Operating multiple applications independently creates repetitive authentication work and inconsistent access management. ATLAS consolidates that responsibility into a central identity service.</p>
      <h4>Case study</h4>
      <p>Built a customized distribution on the authentik identity engine with OAuth2/OIDC and SAML integration, application-specific policies, role management, passkeys and two-factor authentication. Developed an MCP administration interface with permission scoping and automated application onboarding. Packaged and operated the service through a repeatable container deployment pipeline.</p>`,
    links:[
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/ATLAS', primary:true},
      {label:'Sign-in service ↗', url:'https://atlas.anshullabs.com/'}
    ]
  },
  cloud: {
    num:'09 · INFRASTRUCTURE ENGINEERING', title:'Self Hosted Cloud: Production Operations',
    oneliner:`<b>Engineered and operate independently managed Linux infrastructure supporting application deployment, private Git hosting, databases, identity, mail, monitoring and disaster recovery.</b>`,
    tags:['Linux','Docker','Coolify','PostgreSQL','Supabase','Gitea','Qdrant','n8n'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted direct control over the services my products depend on, including how they are deployed, secured, backed up and recovered.</p>
      <h4>Case study</h4>
      <p>Operate a four-server Batch fleet and supporting personal infrastructure using Linux, Docker and Coolify. Run self-hosted Supabase/PostgreSQL, Gitea, ATLAS, Stalwart mail, Nextcloud, Libredesk, SeaweedFS backups, Qdrant and n8n. Established release pipelines, encrypted offsite database backups, uptime monitoring and automated recovery checks; migrated Batch to independently managed infrastructure and checked database consistency.</p>`,
    links:[]
  },
  ariaos: {
    num:'10 · DESKTOP SYSTEMS AND AI INFRASTRUCTURE', title:'Aria OS: Desktop AI Workspace',
    oneliner:`<b>An Electron desktop workspace extending ARIA into Windows and macOS</b> with integrated agent execution, workspace isolation and centralized sign-in.`,
    tags:['Electron','TypeScript','Next.js','Supabase','GitHub Actions'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted the assistant to participate in a persistent desktop environment rather than remain confined to individual chat interfaces.</p>
      <h4>Case study</h4>
      <p>Developed an OS-style shell, window management, application registry, local execution worker and workspace-aware data model. Established a release pipeline for Windows and Apple Silicon and Intel macOS packages, with releases v1.0.0 through v1.0.4. Aria OS is the desktop surface of ARIA, the personal AI system featured above.</p>`,
    links:[{label:'Releases ↗', url:'https://github.com/itsramananshul/aria-os-releases', primary:true}]
  },
  speechlens: {
    num:'11 · LOCAL AI AND PRIVACY', title:'SpeechLens: Local Transcription',
    oneliner:`<b>A local transcription application that keeps audio on the user's computer</b> while providing editable, searchable and timestamped transcripts.`,
    tags:['Python','Flask','Whisper','PyTorch','JavaScript'],
    body:`
      <h4>Why I built it</h4>
      <p>Audio recordings can contain sensitive personal or professional information, and transcription should not necessarily require uploading them to a remote service.</p>
      <h4>Case study</h4>
      <p>Built a Whisper transcription workflow with GPU detection, CPU fallback, queued files, model selection, automatic language detection, transcript editing and multiple export formats. The browser interface communicates with a local backend rather than sending recordings to a third-party transcription service.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/SpeechLens', primary:true}]
  },
  tutor: {
    num:'12 · ADAPTIVE LEARNING SYSTEMS', title:'Personal AI Programming Tutor',
    oneliner:`<b>A conversational learning environment built to help me understand C++ at my own pace</b>, with interactive questions and alternative explanations of programming concepts.`,
    tags:['C++','Conversational AI','Self-directed Learning'],
    body:`
      <h4>Why I built it</h4>
      <p>During my second semester at UC, I struggled to follow some C++ explanations in class. I wanted a learning environment where I could interrupt with questions, revisit unfamiliar ideas and work through concepts independently.</p>
      <h4>Case study</h4>
      <p>Developed a personal tutoring workflow around conversational instruction, follow-up questions and concept exploration. The purpose was to learn the language, rather than simply receive completed solutions.</p>`,
    links:[]
  },
  esprouter: {
    num:'13 · EMBEDDED NETWORKING', title:'ESP8266 Secure Router',
    oneliner:`<b>Microcontroller firmware that turns an ESP8266 into a configurable Wi-Fi router</b> with protected wireless access and browser-based administration.`,
    tags:['C++','Arduino','ESP8266','lwIP'],
    body:`
      <h4>Case study</h4>
      <p>Built upstream station connectivity, a protected access point and network address translation, with configuration stored on the device. Added a browser management portal and firmware configuration workflows so the device can be administered without recompiling it for every change. A low-cost embedded networking experiment, not a certified enterprise router.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/esp8266-secure-ap-router', primary:true}]
  },
  emo: {
    num:'14 · ROBOTICS AND HARDWARE INTEGRATION', title:'EMO Robot: Custom Device Integration',
    oneliner:`<b>Custom control and voice integration for a physical desktop robot.</b>`,
    tags:['Python','FastAPI','Bluetooth LE','Voice'],
    body:`
      <h4>Case study</h4>
      <p>Developed a FastAPI and Bluetooth LE interface to communicate with the robot and experimented with a custom voice-service integration. Validated the control and voice behavior on the physical hardware.</p>`,
    links:[]
  },
  habitfuel: {
    num:'15 · PERSONAL ANALYTICS AND WELLNESS', title:'HabitFuel: Routines and Wellness',
    oneliner:`<b>A personal routine and wellness application for tracking goals, completions and progress.</b>`,
    tags:['JavaScript','Supabase','ATLAS SSO'],
    body:`
      <h4>Case study</h4>
      <p>Built daily routine tracking, goal management, calorie logging and progress reports on Supabase, with centralized sign-in through ATLAS. Designed to consolidate routine and wellness information in one workspace.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/habitfuel', primary:true}]
  },
  loopin: {
    num:'16 · SOCIAL COMPUTING', title:'LoopIn: Social Platform Prototype',
    oneliner:`<b>A social application prototype for sharing live moments and media within authenticated communities.</b>`,
    tags:['Next.js','TypeScript','Supabase','PostgreSQL'],
    body:`
      <h4>Case study</h4>
      <p>Developed a Next.js and Supabase product with a social feed, account flows, media storage and database access policies. A prototype exploring social interaction and privacy, not a launched network.</p>`,
    links:[]
  },
  keyhole: {
    num:'17 · PRIVACY AND CREDENTIAL MANAGEMENT', title:'Keyhole: Self-Hosted Password Vault',
    oneliner:`<b>A customized password vault interface packaged for repeatable self-hosted deployment.</b>`,
    tags:['Vaultwarden','Docker','CSS'],
    body:`
      <h4>Case study</h4>
      <p>Extended Vaultwarden's compatible web vault with custom interface branding and a Docker packaging workflow. This is customization and deployment engineering on an existing password-vault engine, not a newly invented cryptographic storage system.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/vaultwarden-keyhole', primary:true}]
  },
  unispec: {
    num:'18 · OPEN SOURCE DEVELOPER TOOLING', title:'UniSpec: Open Source Contributions',
    oneliner:`<b>Merged contributions to a Rust tool for specification-driven software development.</b>`,
    tags:['Rust','MCP','CLI','Open Source'],
    body:`
      <h4>Case study</h4>
      <p>Contributed two merged pull requests expanding CLI initialization, MCP integrations, workspace management, change tracking and adapter workflows. UniSpec belongs to its original maintainers; these are specific upstream contributions.</p>`,
    links:[
      {label:'Upstream GitHub ↗', url:'https://github.com/uwzis/UniSpec', primary:true},
      {label:'Merged PR #15 ↗', url:'https://github.com/uwzis/UniSpec/pull/15'},
      {label:'Merged PR #17 ↗', url:'https://github.com/uwzis/UniSpec/pull/17'}
    ]
  },
  auriva: {
    num:'19 · MULTI-FAITH LEARNING', title:'Auriva AI: Multi-Faith Learning and Reflection',
    oneliner:`<b>A multi-faith learning and reflection platform spanning 19 selectable scripture sources</b>, with source-specific conversations, daily readings and voice interaction engineered differently for iOS, Android and desktop.`,
    tags:['JavaScript','Vercel Edge','Supabase','Gemini 2.5','Web Speech API','Voice AI','API.Bible','Multi-Faith'],
    body:`
      <h4>What's actually built</h4>
      <ul>
        <li><b>Verse retrieval runs a 3-tier cascade:</b> 4 live scripture APIs at tier one (GurbaniNow, alQuran.cloud, VedicScriptures, API.Bible), Gemini generation with per-source prompts at tier two, hardcoded verse pools at tier three. Zero UI errors regardless of network state.</li>
        <li><b>Two-phase VAD runs 2 calibration passes</b> before each desktop voice session: it measures ambient silence before TTS fires, then re-measures speaker bleed while TTS plays, deriving a threshold that blocks self-triggering without cutting off a real user speaking over the AI.</li>
        <li><b>Android TTS sentence-chunking</b> splits every response into individual sentences chained as separate speech objects via callbacks, working around the OS hard utterance cutoff; each sentence carries its own safety timeout.</li>
        <li><b>iOS audio unlock</b> fires a near-silent utterance inside the button-click gesture handler before voice mode activates, bypassing the browser's restriction on <code>speechSynthesis</code> in async contexts.</li>
        <li><b>Bible verse pipeline is two-stage:</b> Gemini runs a high-temperature reference-selection pass across all 66 books, then API.Bible retrieves the actual text with a three-translation waterfall fallback (NIV → KJV → AMP).</li>
        <li><b>Gemini SSE edge proxy on Vercel Edge Runtime</b> parses the stream and forwards raw text tokens, so first words reach the client before the full response is computed.</li>
        <li><b>Message editing</b> truncates in-memory history at the selected index, wipes and atomically re-inserts the Supabase <code>messages</code> table, restores the original text into the input for re-submission.</li>
        <li><b>Dual-path auth boot</b> runs <code>getSession</code> and <code>onAuthStateChange</code> in parallel with a readiness guard specifically for Safari's post-redirect timing issues on older iOS.</li>
        <li><b>No framework:</b> auth screen, onboarding flow, and full chat interface hand-built in vanilla ES modules.</li>
      </ul>
      <p>Daily readings come directly from scripture APIs where available; other passages and explanations are generated by the model and labeled as such, with deterministic fallbacks.</p>
      <h4>Stack</h4>
      <p class="stack-line">Gemini 2.5 Flash · Vercel Edge Functions · Supabase (Auth + Postgres + RLS) · Vanilla ES Modules · Web Speech API · API.Bible · alQuran.cloud · GurbaniNow · VedicScriptures</p>`,
    links:[
      {label:'View live ↗', url:'https://auriva-ai.anshulraman.com/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/Auriva-AI'}
    ]
  },
  gradintel: {
    num:'20 · ACADEMIC PLATFORM', title:'GradIntel: Academic Performance Platform',
    oneliner:`<b>Full-stack GPA dashboard with AI assistants, grade simulator, study planner, and Canvas LMS integration.</b> Live at gradintel.anshulraman.com. Project records report 45+ students and 450+ GPA simulations.`,
    tags:['JavaScript','Supabase','Canvas LMS','Gemini','Groq','Claude','OpenAI'],
    body:`
      <h4>What's inside</h4>
      <ul>
        <li>Cloud-synced GPA dashboard: cumulative GPA, semester GPA, credits, at-risk warnings across every device via Supabase.</li>
        <li>Grade Simulator with sliders for what-if scenarios + safe-zone calculator for every remaining exam.</li>
        <li>Multi-model AI Assistant (Groq, Gemini, Claude, OpenAI) plus syllabus PDF parser that auto-populates exam structure.</li>
        <li>Study Planner: Pomodoro timer, deadline tracker, mood log, AI-generated risk-ranked focus plans.</li>
        <li>Canvas LMS integration to auto-pull live grades from the university portal.</li>
        <li>Degree Tracker with AI-powered degree-plan PDF import and target GPA calculator.</li>
        <li>Gamification: XP, badges, GPA streaks, level titles, shareable cards, configurable GPA scales (4.0 / 4.3 / 5.0).</li>
      </ul>
      <h4>Usage</h4>
      <p>Project records report 45+ students and 450+ GPA simulations. These are the project's own records, not independently audited analytics.</p>`,
    links:[
      {label:'View live ↗', url:'https://gradintel.anshulraman.com/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/gradintel'}
    ]
  },
  credix: {
    num:'21 · FINTECH', title:'Credix: Fintech-grade Budgeting MVP',
    oneliner:`<b>Connect a real bank account, watch transactions categorize themselves, set budgets, and get AI spending insights, with international currency conversion baked in.</b> Live at <em>credix.anshulraman.com</em>.`,
    tags:['Next.js','React','TypeScript','Tailwind','Supabase','PostgreSQL','Plaid','OpenAI GPT-4o-mini','SWR','Vercel','GitHub Actions'],
    body:`
      <h4>What's actually built</h4>
      <ul>
        <li><b>Plaid Link integration</b> for real bank-account connectivity, with the <code>transactionsSync</code> cursor API to incrementally pull transactions and reconcile state without re-fetching the world.</li>
        <li><b>Dual-path categorization</b>: deterministic rule-based engine first, optional GPT-4o-mini pass for ambiguous transactions. Every category change is auditable.</li>
        <li><b>Monthly budget tracking</b> with alert thresholds and spend-pace projections so you know mid-month whether you're on track.</li>
        <li><b>Subscription detection</b> from transaction patterns: finds recurring charges by amount + cadence + merchant fingerprint, surfaces them as a list you can cancel.</li>
        <li><b>International currency conversion</b> via Open Exchange Rates so transactions in foreign currencies normalize to your home currency for budgeting.</li>
        <li><b>AI spending insights</b> (GPT-4o-mini) that summarize where your money went, flag anomalies, and recommend cuts, generated on demand, not on every page load.</li>
        <li><b>Supabase + RLS</b> for auth and per-user data isolation. Postgres functions (<code>PLpgSQL</code>) handle the heavier categorization and aggregation logic at the DB layer.</li>
        <li><b>SWR hooks</b> (<code>useTransactions</code>, <code>useBudgets</code>, <code>useSubscriptions</code>) for cache + revalidation: instant UI, eventual consistency.</li>
        <li><b>GitHub Actions CI</b>: type-check, lint, build on every push. Vercel auto-deploys main.</li>
      </ul>
      <h4>Stack</h4>
      <p class="stack-line">Next.js · React · TypeScript · Tailwind CSS · Supabase (Auth + Postgres + RLS) · PLpgSQL · Plaid · OpenAI GPT-4o-mini · Open Exchange Rates · SWR · Vercel · GitHub Actions</p>`,
    links:[
      {label:'View live ↗', url:'https://credix.anshulraman.com/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/credix'}
    ]
  },
  reachout: {
    num:'22 · OUTREACH AUTOMATION', title:'ReachOut: Automated Job Outreach Platform',
    oneliner:`<b>Full-stack cold email automation that finds recruiters across 4 job boards, generates personalized emails, and sends them from your own Gmail.</b> Built for job seekers who want to skip the queue.`,
    tags:['JavaScript','Supabase','Gmail API','Google OAuth','Microsoft OAuth','Hunter.io','RapidAPI'],
    body:`
      <h4>What it does</h4>
      <ul>
        <li>Cloud-synced campaign dashboard: emails sent, companies reached, delivery rate, and campaign history across every device via Supabase.</li>
        <li>Multi-source job search across LinkedIn, Indeed, Glassdoor &amp; Handshake: filter by source and select listings in one click.</li>
        <li>Recruiter email finder that generates 6 pattern variations per contact (<code>firstname@</code>, <code>f.lastname@</code>, <code>fi.last@</code>, etc.) with confidence scoring.</li>
        <li>Variable-driven email template editor with live preview: auto-swaps recruiter name, company, job title, and your skills per send.</li>
        <li>Gmail &amp; Outlook OAuth integration: emails sent from your own account with resume attached, never from a shared server.</li>
        <li>4-step campaign wizard: profile builder, job selector, email composer, live send queue with per-job status tracking.</li>
        <li>Setup integrations for Hunter.io (email accuracy) and RapidAPI JSearch (live job data) with embedded step-by-step instructions.</li>
      </ul>`,
    links:[
      {label:'View live ↗', url:'https://reachout.anshulraman.com/', primary:true},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/reachout'}
    ]
  },
  phone: {
    num:'23 · LOCAL VOICE AI', title:'AI Phone Agent: Local Voice AI System',
    oneliner:`<b>Fully working AI phone agent that answers calls and holds real conversations</b>, running completely free on a local machine. No OpenAI, no paid APIs.`,
    tags:['Twilio','Node.js','Python','Ollama','Faster-Whisper','Flask','gTTS'],
    body:`
      <h4>How it works</h4>
      <ul>
        <li>Voice pipeline integrating Twilio call handling, local Whisper transcription, LLaMA 3.2 via Ollama, and gTTS text-to-speech into a single real-time conversation loop.</li>
        <li>Dual server architecture with Node.js handling Twilio webhooks and Python handling AI processing, communicating internally to keep the call alive during inference.</li>
        <li>Built a polling system to solve live call timing: keeps the call open every 5 seconds while AI processes, then plays reply the moment it's ready.</li>
        <li>Fully local and free: LLaMA 3.2 runs on device via Ollama, Whisper transcribes locally, total cost is $1/month for the Twilio number.</li>
        <li>Debugged and resolved webhook routing, call state management, Python and Node intercommunication, and package dependency conflicts across the full stack.</li>
      </ul>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/ai-phone-agent/', primary:true}]
  },
  ev3: {
    num:'24 · ENGINEERING DESIGN', title:'EV3 Autonomous Robot: UC Engineering Design Project',
    oneliner:`<b>Fully autonomous robot that navigates a line track, detects and grabs a bin by weight classification, and delivers it to the correct drop zone.</b> Built from scratch with zero prior hardware experience.`,
    tags:['LabVIEW','LEGO Mindstorms EV3','Sensors','State Machine','ENED1002C'],
    body:`
      <h4>What I built</h4>
      <ul>
        <li>Single LabVIEW While Loop with a Grabbed boolean state machine controlling every behavior in real time: line following, bin detection, claw actuation, carry, and drop-off. No sequential structures, no human input.</li>
        <li>Dual color sensors in Detect mode straddle the 1-inch black line edges for real-time directional correction. Ultrasonic proximity sensor triggers motorized gear-driven claw at under 5cm distance.</li>
        <li>4 physical prototype iterations (gear train → tricycle → forklift redesign → final claw build) and 5 complete software architecture rewrites before landing on the final design.</li>
        <li>45 documented test runs across 3 experimental factors (surface color, lighting conditions, and tape contrast) with full descriptive statistics to validate sensor reliability before demo day.</li>
        <li>Applied the full engineering design process: stakeholder analysis, morphological charts across 6 design functions, weighted decision matrices, and descriptive statistics. Not just built it, actually engineered it.</li>
      </ul>`,
    links:[{label:'View LinkedIn post ↗', url:'https://www.linkedin.com/posts/anshulraman06_engineering-robotics-labview-ugcPost-7454015401723719680-FJUj', primary:true}]
  },
  atm: {
    num:'25 · SYSTEMS', title:'Python Banking & ATM System',
    oneliner:`<b>Full console-based banking with persistent storage, PIN security &amp; admin panel.</b>`,
    tags:['Python','File I/O','ATM Logic'],
    body:`
      <h4>Features</h4>
      <ul>
        <li>Unique account IDs and PINs with duplicate-collision detection.</li>
        <li>Persistent storage via <code>save_accounts()</code>, which rewrites <code>accounts.txt</code> after every operation.</li>
        <li>3-attempt PIN lockout with auto-lock on failure, reset on success.</li>
        <li>Admin panel: view all accounts, unlock cards, robust input validation.</li>
      </ul>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/atm-system', primary:true}]
  },
  bus: {
    num:'26 · SYSTEMS', title:'Python Bus Booking System',
    oneliner:`<b>File-backed bus reservation with seat tracking, cancellation, and unique booking IDs.</b>`,
    tags:['Python','File I/O','Booking Logic'],
    body:`
      <h4>Features</h4>
      <ul>
        <li>Unique booking IDs validated against existing records to avoid collisions.</li>
        <li>Per-bus seat availability synced on every booking and cancellation.</li>
        <li>File storage persists bookings, rebuilding seat counts at startup.</li>
        <li>Handles invalid input gracefully; rebuilds bookings file after cancellations.</li>
      </ul>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/bus-booking-system/', primary:true}]
  },
  med: {
    num:'27 · AI HARDWARE', title:'AI-Integrated Medicine Dispensing Machine',
    oneliner:`<b>Assistive hardware prototype for Alzheimer's and dementia patients</b>, designed to reduce missed doses and improve caregiver visibility.`,
    tags:['AI Hardware','Facial Recognition','IoT','ENED'],
    body:`
      <h4>What it does</h4>
      <ul>
        <li>4-person team prototype: a smart dispenser that verifies the patient, delivers the scheduled dose, and escalates emergencies.</li>
        <li>Camera-based facial recognition verifies the patient before dispensing, reducing the chance of a wrong-patient dose in the prototype.</li>
        <li>Automated alerts to caregivers + emergency call trigger in life-threatening scenarios.</li>
        <li>Explores medication adherence, caregiver burden, and patient safety. A prototype, not a certified medical device.</li>
      </ul>`,
    links:[]
  },
  rat: {
    num:'28 · OFFENSIVE SECURITY', title:'RAT Development & Pen Testing',
    oneliner:`<b>Controlled Remote Access Trojan lab</b>: full-device compromise, 12+ remote functions, ethical documentation. Lab-only, ethically operated.`,
    tags:['Metasploit','Kali Linux','Offensive Labs'],
    body:`
      <h4>What I researched</h4>
      <ul>
        <li>Cross-platform RAT: real-time surveillance, GPS tracking, SMS exfiltration in isolated lab.</li>
        <li>Post-exploitation research on Android &amp; Windows: documented system permission weaknesses.</li>
        <li>Compiled ethical-use guidelines and mitigation steps as final deliverable.</li>
      </ul>`,
    links:[]
  },
  wifi: {
    num:'29 · WIRELESS SECURITY', title:'Wi-Fi Penetration Testing Device',
    oneliner:`<b>ESP8266 wireless auditing</b>: evil twin APs, deauth testing, 50+ beacon floods.`,
    tags:['ESP8266','Aircrack-ng','Wireless Security'],
    body:`
      <h4>What I built</h4>
      <ul>
        <li>Portable tool evaluating 802.11 vulnerabilities and deauthentication resilience.</li>
        <li>"Evil Twin" APs audited 20+ device connection attempts in a controlled environment.</li>
        <li>50+ simultaneous beacon signals to study wireless congestion thresholds.</li>
      </ul>`,
    links:[{label:'View LinkedIn post ↗', url:'https://www.linkedin.com/posts/anshulraman06_hardware-embeddedsystems-developerjourney-activity-7422510046862835712-nYUH', primary:true}]
  },
  phish: {
    num:'30 · SOCIAL ENGINEERING', title:'Phishing Website Simulation',
    oneliner:`<b>End-to-end phishing campaigns in a secure lab</b>: credential harvesting, MFA mitigation, defensive analysis.`,
    tags:['SET','Social Engineering','User Defense'],
    body:`
      <h4>What I learned</h4>
      <ul>
        <li>Rebuilt phishing workflows to study password capture and social engineering tactics.</li>
        <li>Fake login portals and credential harvesting flows recreated in secure local lab.</li>
        <li>Mitigation: MFA enforcement, user awareness training, email filtering policies.</li>
      </ul>`,
    links:[]
  }
};

const STACK = [
  // Languages & runtimes
  { name:'Python',       slug:'python',          c:'#3776AB', d:'3776AB' },
  { name:'TypeScript',   slug:'typescript',      c:'#3178C6', d:'3178C6' },
  { name:'JavaScript',   slug:'javascript',      c:'#F7DF1E', d:'F7DF1E' },
  { name:'Java',         slug:'openjdk',         c:'#ED8B00', d:'ED8B00' },
  { name:'C',            slug:'c',               c:'#A8B9CC', d:'A8B9CC' },
  { name:'C++',          slug:'cplusplus',       c:'#00599C', d:'4F8DD4' },
  { name:'C#',           slug:'csharp',          c:'#239120', d:'4FB820' },
  { name:'Go',           slug:'go',              c:'#00ADD8', d:'00ADD8' },
  { name:'Rust',         slug:'rust',            c:'#FFFFFF', d:'FFFFFF' },
  { name:'Kotlin',       slug:'kotlin',          c:'#7F52FF', d:'A88BFF' },
  { name:'Swift',        slug:'swift',           c:'#F05138', d:'F05138' },
  { name:'Dart',         slug:'dart',            c:'#0175C2', d:'2EA7E0' },
  { name:'Ruby',         slug:'ruby',            c:'#CC342D', d:'CC342D' },
  { name:'PHP',          slug:'php',             c:'#777BB4', d:'A8ADDD' },
  { name:'MATLAB',       slug:'mathworks',       c:'#0076A8', d:'4FA8D4' },
  { name:'Bash',         slug:'gnubash',         c:'#4EAA25', d:'4EAA25' },
  { name:'PowerShell',   slug:'powershell',      c:'#5391FE', d:'5391FE' },
  { name:'Node.js',      slug:'nodedotjs',       c:'#5FA04E', d:'5FA04E' },
  { name:'Deno',         slug:'deno',            c:'#70FFAF', d:'70FFAF' },
  // Frontend / frameworks
  { name:'React',        slug:'react',           c:'#61DAFB', d:'61DAFB' },
  { name:'Next.js',      slug:'nextdotjs',       c:'#FFFFFF', d:'FFFFFF' },
  { name:'Tailwind',     slug:'tailwindcss',     c:'#06B6D4', d:'06B6D4' },
  { name:'Three.js',     slug:'threedotjs',      c:'#FFFFFF', d:'FFFFFF' },
  { name:'Flask',        slug:'flask',           c:'#FFFFFF', d:'FFFFFF' },
  { name:'SWR',          slug:'swr',             c:'#FFFFFF', d:'FFFFFF' },
  { name:'HTML5',        slug:'html5',           c:'#E34F26', d:'E34F26' },
  { name:'CSS3',         slug:'css3',            c:'#1572B6', d:'1572B6' },
  { name:'PWA',          slug:'pwa',             c:'#5A0FC8', d:'A077F5' },
  // Data / cloud / deploy
  { name:'PostgreSQL',   slug:'postgresql',      c:'#4169E1', d:'4169E1' },
  { name:'Supabase',     slug:'supabase',        c:'#3ECF8E', d:'3ECF8E' },
  { name:'Vercel',       slug:'vercel',          c:'#FFFFFF', d:'FFFFFF' },
  { name:'Google Cloud', slug:'googlecloud',     c:'#4285F4', d:'4285F4' },
  { name:'GH Actions',   slug:'githubactions',   c:'#2088FF', d:'2088FF' },
  // AI / LLMs / Voice
  { name:'OpenAI',       slug:'openai',          c:'#74AA9C', d:'EFEFEF' },
  { name:'Claude',       slug:'anthropic',       c:'#D97757', d:'D97757' },
  { name:'Gemini',       slug:'googlegemini',    c:'#8E75B2', d:'8E75B2' },
  { name:'Grok / xAI',   slug:'x',               c:'#FFFFFF', d:'FFFFFF' },
  { name:'Meta · LLaMA', slug:'meta',            c:'#0866FF', d:'4F8DFF' },
  { name:'DeepSeek',     slug:'deepseek',        c:'#4D6BFE', d:'4D6BFE' },
  { name:'Ollama',       slug:'ollama',          c:'#FFFFFF', d:'FFFFFF' },
  { name:'HuggingFace',  slug:'huggingface',     c:'#FFD21E', d:'FFD21E' },
  { name:'ElevenLabs',   slug:'elevenlabs',      c:'#FFFFFF', d:'FFFFFF' },
  // APIs / integrations
  { name:'Google',       slug:'google',          c:'#4285F4', d:'4285F4' },
  { name:'Gmail',        slug:'gmail',           c:'#EA4335', d:'EA4335' },
  { name:'Calendar',     slug:'googlecalendar',  c:'#4285F4', d:'4285F4' },
  { name:'Microsoft',    slug:'microsoft',       c:'#5E5E5E', d:'B7B7B7' },
  { name:'Outlook',      slug:'microsoftoutlook',c:'#0078D4', d:'2EA7E0' },
  { name:'Edge',         slug:'microsoftedge',   c:'#0078D7', d:'2EA7E0' },
  { name:'Telegram',     slug:'telegram',        c:'#26A5E4', d:'26A5E4' },
  { name:'GitHub',       slug:'github',          c:'#9CA3AF', d:'FFFFFF' },
  { name:'Twilio',       slug:'twilio',          c:'#F22F46', d:'F22F46' },
  { name:'Canvas',       slug:'instructure',     c:'#E72429', d:'E72429' },
  // Job-board scrape sources (ReachOut)
  { name:'LinkedIn',     slug:'linkedin',        c:'#0A66C2', d:'2D87E2' },
  { name:'Indeed',       slug:'indeed',          c:'#003A9B', d:'4D88E0' },
  { name:'Glassdoor',    slug:'glassdoor',       c:'#0CAA41', d:'34D26B' },
  // Security
  { name:'Kali',         slug:'kalilinux',       c:'#557C94', d:'9DB7C9' },
  { name:'Parrot',       slug:'parrotsecurity',  c:'#15D3F6', d:'15D3F6' },
  { name:'Wireshark',    slug:'wireshark',       c:'#1679A7', d:'4FA8D4' },
  { name:'Metasploit',   slug:'metasploit',      c:'#2596CD', d:'2596CD' },
  { name:'Hashcat',      slug:'hashcat',         c:'#FFFFFF', d:'FFFFFF' },
  // Systems / tools / hardware
  { name:'Linux',        slug:'linux',           c:'#FCC624', d:'FCC624' },
  { name:'Ubuntu',       slug:'ubuntu',          c:'#E95420', d:'E95420' },
  { name:'Arch Linux',   slug:'archlinux',       c:'#1793D1', d:'2EB8F0' },
  { name:'macOS',        slug:'apple',           c:'#FFFFFF', d:'FFFFFF' },
  { name:'Windows',      slug:'windows11',       c:'#0078D4', d:'2EA7E0' },
  { name:'Git',          slug:'git',             c:'#F05032', d:'F05032' },
  { name:'VS Code',      slug:'visualstudiocode',c:'#007ACC', d:'2EA7E0' },
  { name:'Raspberry Pi', slug:'raspberrypi',     c:'#A22846', d:'CC4477' },
  { name:'Arduino',      slug:'arduino',         c:'#00979D', d:'00979D' },
  { name:'Espressif',    slug:'espressif',       c:'#E7352C', d:'E7352C' }
];
