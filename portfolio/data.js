// Content preserved from the original portfolio.
const PROJECTS = {
  flick: {
    num:'TRACK 01 · OPEN SOURCE COMPUTER-USE AGENT', title:'Flick: Open Source Computer-Use Agent',
    oneliner:`<b>I didn't want another AI subscription. Things escalated.</b> An open-source computer-use agent that lets AI interact with native applications through voice and text, connecting computers and phones across 5 operating systems.`,
    tags:['Python','Swift','Rust','Kotlin','WebSockets','MCP'],
    body:`
      <video class="case-film" controls playsinline preload="none" poster="assets/project-previews/flick/02-demo-poster.webp" aria-label="Flick demo video">
        <source src="assets/flick-demo.mp4" type="video/mp4">
      </video>
      <h4>How it started</h4>
      <p>When OpenAI released Skydive, my first thought was, "This is really cool." My second thought was, "Do I really need another subscription?"</p>
      <p>I came across an open-source alternative called Freefall, but it didn't work reliably enough for me. So I decided to build my own.</p>
      <p>What started as an attempt to create a free alternative eventually turned into a much more ambitious question: what would a computer-use agent look like if I built it around the way I actually use my devices?</p>
      <p>That's how Flick started.</p>
      <h4>Why stop at one device?</h4>
      <p>I use multiple devices, and I didn't want an AI assistant that was restricted to whichever computer or phone I happened to be using.</p>
      <p>I developed Flick Link, an authenticated communication system that allows paired phones and computers to send tasks to one another.</p>
      <p>You can speak to your phone and have your computer execute the task, or send instructions from your computer to a paired phone.</p>
      <p>The goal is to make interacting with devices feel like one connected experience rather than several isolated operating systems.</p>
      <img class="case-shot" src="assets/project-previews/flick/06-link-devices.webp" alt="Flick settings on a Mac: the Link page with a Windows PC, an iPhone and an Android phone paired" width="1440" height="1061" loading="lazy" decoding="async">
      <h4>Making it fast enough to actually use</h4>
      <p>Getting an AI agent to click buttons is one thing. Getting it to respond quickly enough that you don't give up and click the buttons yourself is another.</p>
      <p>I developed a low-latency execution pipeline using deterministic command routing, speculative planning, batched API calls and parallel accessibility tree traversal.</p>
      <p>On a 436-node macOS Finder accessibility tree, the optimized traversal reduced scan latency from <b>480-1,027 ms to 45-56 ms</b>. That measures one accessibility scan on a real Mac, not a whole task from start to finish.</p>
      <p>For common commands, Flick can bypass model inference entirely.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Built an open-source computer-use agent combining multimodal LLM planning, accessibility tree analysis and native input automation to execute natural language instructions across 5 operating systems.</li>
        <li>Developed a low-latency execution pipeline using deterministic command routing, speculative planning, batched API calls and parallel tree traversal.</li>
        <li>Implemented an asynchronous agent runtime with concurrent planning and execution, stale state validation, action verification and interruptible workflows.</li>
        <li>Developed authenticated cross-device task delegation using certificate-pinned TLS, alongside a WebSocket-based client-runtime protocol.</li>
        <li>Integrated local speech recognition, interchangeable AI providers and real-time user corrections.</li>
        <li>Published source code, public releases and developer documentation.</li>
      </ul>
      <h4>What I learned</h4>
      <p>An impressive AI demo and a genuinely useful AI product are very different things.</p>
      <p>Most of the interesting engineering happens in the gap between the two: latency, verification, recovery, state management and dealing with everything that can go wrong when a model interacts with real software.</p>
      <p>Apparently, avoiding another subscription was enough motivation to build an entire cross-platform computer-use agent.</p>
      <h4>The fine print</h4>
      <p>Flick is free and MIT licensed, but the AI provider you connect may charge for model access. Features differ by platform: Linux is in beta, the iPhone app is built through Xcode, and Flick Link covers Mac, Windows, Android and iPhone. Devices need to be paired and given permission before anything can be controlled.</p>
      <p>Flick builds on open-source work by Farza, the Freefall contributors and the OpenSkydive contributors. Full credits are in the repository's license files.</p>
      <h4>Stack</h4>
      <p class="stack-line">Python · Swift · Rust · Kotlin · WebSockets · MCP</p>`,
    links:[
      {label:'Website ↗', url:'https://flick.anshullabs.com/', primary:true},
      {label:'Download ↗', url:'https://github.com/itsramananshul/flick/releases/latest'},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/flick'},
      {label:'Architecture ↗', url:'https://github.com/itsramananshul/flick/blob/main/desktop/README.md'},
      {label:'Device communication ↗', url:'https://github.com/itsramananshul/flick/blob/main/docs/link.md'}
    ]
  },
  roo: {
    num:'TRACK 02 · OPEN SOURCE AI BROWSER', title:'Roo: The AI Browser',
    oneliner:`<b>I wanted an AI browser without another AI subscription. So I built one.</b> An open-source Chromium-based AI browser that lets users automate the web using existing AI subscriptions, API providers, installed coding agents or locally running models.`,
    tags:['TypeScript','React','Bun','Chromium','MCP'],
    body:`
      <h4>Why I built it</h4>
      <p>Most AI browsers want you to use their AI, their subscription and their ecosystem.</p>
      <p>I already had access to multiple AI models and coding agents. I wanted a browser that could use those instead of asking me to pay for another service.</p>
      <p>Roo started as an experiment in building that experience.</p>
      <h4>What it does</h4>
      <p><b>The agent does the work.</b> Tell the agent in the side panel what you need and it reads the page you're on, clicks, fills things in and hands back the result, using 57 browser tools. Here it books a hotel while the side panel shows each step.</p>
      <img class="case-shot" src="assets/project-previews/roo/01-agent-at-work.webp" alt="Roo promotional image: the agent books a hotel while the side panel shows each step" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Bring your own AI.</b> Roo can find 11 known coding agent CLIs on your computer, including Claude Code, Codex and OpenCode, and run on the subscription you already have. You can also use your own API keys for OpenAI, Anthropic and Gemini, or fully local models through Ollama.</p>
      <img class="case-shot" src="assets/project-previews/roo/02-bring-your-own-ai.webp" alt="Roo promotional image: choosing Claude Code, Codex, OpenCode or your own OpenAI, Anthropic, Gemini or Ollama key" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Work that runs on its own.</b> Scheduled tasks run on their own with retries and show what changed since the last run, and page watches tell you when a page you care about changes.</p>
      <img class="case-shot" src="assets/project-previews/roo/03-schedules-and-watches.webp" alt="Roo promotional image: scheduled tasks and page watches" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Move in from another browser.</b> Import bookmarks, history and passwords from Chrome, Edge, Brave and more. Everything is read and decrypted on your own computer.</p>
      <img class="case-shot" src="assets/project-previews/roo/04-import-from-another-browser.webp" alt="Roo promotional image: importing from another browser" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>Talk to it.</b> Hold the voice key (Right Option on Mac) and speak. Transcription runs on your device, with macOS speech on Mac and whisper.cpp on Windows.</p>
      <img class="case-shot" src="assets/project-previews/roo/05-voice.webp" alt="Roo promotional image: voice input" width="1440" height="810" loading="lazy" decoding="async">
      <p><b>A home page built for the agent.</b> Every new tab opens to a page where you pick a provider or agent and start a task, with your recent sites and the results of scheduled tasks alongside.</p>
      <img class="case-shot" src="assets/project-previews/roo/06-new-home-page.webp" alt="Roo promotional image: the new tab home page" width="1440" height="810" loading="lazy" decoding="async">
      <h4>Making smaller models useful</h4>
      <p>One of the most interesting problems I encountered was context management.</p>
      <p>The agent's complete tool catalogue could consume roughly 40K tokens, while smaller local models might only support an 8K-token context window.</p>
      <p>Giving those models more tools was actually making them less capable because they couldn't retain enough useful context.</p>
      <p>I implemented dynamic token budgeting, selective tool exposure, on-demand tool discovery and prompt compaction to make the broader tool catalogue accessible without loading all of it into the context window at once.</p>
      <h4>When agents do things twice</h4>
      <p>An AI agent repeating a harmless search is annoying. An agent repeating an email submission or purchase is a much more interesting problem.</p>
      <p>I implemented persistent action journaling and retry reconciliation so the system can check whether a consequential action already occurred before attempting it again.</p>
      <p>This helps preserve recoverable task state and guard against duplicate actions across failures and restarts.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Built and released an open-source Chromium-based browser agent platform supporting 57 browser tools, local and cloud inference, interoperability with installed coding agent CLIs, multimodal document processing and scheduled automation.</li>
        <li>Implemented adaptive context management for resource-constrained models through dynamic token budgeting, selective tool exposure, on-demand discovery and prompt compaction.</li>
        <li>Developed persistent action journaling, retry reconciliation and sequential tool execution to improve execution reliability.</li>
        <li>Integrated local speech input, browser session management, scheduled workflows, page monitoring and user steering.</li>
        <li>Implemented or extended browser integration and document-processing tools, including OCR, PDF forms, code execution and multimodal analysis.</li>
      </ul>
      <h4>Under the hood</h4>
      <ul>
        <li>Roo is a fork of BrowserOS, so the base browser and many of its components come from that project. My work is in extending it: the agent experience, tools and reliability changes described here.</li>
        <li>Ships as a desktop browser for macOS and Windows on a custom Chromium build, with tabs, sign-ins, extensions and history working the way you expect.</li>
        <li>Verified in-app updates from GitHub Releases: an installer is refused unless its SHA-256 matches. Conversations, memory and keys stay in a local database, with no Roo account.</li>
      </ul>
      <p>Turns out getting AI to browse the internet responsibly is a considerably bigger problem than getting it to open a tab.</p>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · React · Bun · Chromium · MCP</p>`,
    links:[
      {label:'Website ↗', url:'https://roo.anshullabs.com/', primary:true},
      {label:'Download ↗', url:'https://github.com/itsramananshul/Roo/releases/latest'},
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/Roo'}
    ]
  },
  aria: {
    num:'TRACK 03 · PERSONAL AI OPERATING SYSTEM', title:'ARIA: Personal AI Operating System',
    oneliner:`<b>I got tired of explaining myself to AI. So I gave it a memory.</b> A persistent personal AI operating system connecting memory, 150+ tools, desktop applications, messaging, voice and custom embedded hardware.`,
    tags:['TypeScript','Python','Node.js','PostgreSQL','Qdrant','Docker','Electron','ESP32','MCP'],
    body:`
      <h4>Why I built it</h4>
      <p>I was using multiple AI platforms, but every new conversation felt like introducing myself to someone who had immediately forgotten everything I had told them yesterday.</p>
      <p>I wanted an assistant that could retain useful knowledge, understand my routines and work across the applications I already used.</p>
      <p>So I started building ARIA.</p>
      <p>What began as a personal assistant gradually became a shared memory, execution and communication system that I now use every day.</p>
      <h4>The problem with memory</h4>
      <p>Storing information is relatively easy. Deciding which information is useful, when to retrieve it and how to keep it up to date is considerably more interesting.</p>
      <p>ARIA combines semantic retrieval, exact-term search, reranking, dated information and incremental indexing to maintain useful context across independent conversations.</p>
      <p>The goal isn't simply to remember everything. It's to make the right information available when it matters.</p>
      <h4>From software to hardware</h4>
      <p>Eventually, I wanted ARIA to be accessible without opening another application.</p>
      <p>That led me to build custom ESP32-based voice and vision hardware with wake-word detection, live interaction and camera integration.</p>
      <p>Apparently, building a personal AI assistant wasn't enough. I also needed to give it a physical presence.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Developed a persistent AI orchestration platform coordinating 150+ tools through a shared execution architecture with multi-provider model routing, delegated computing, persistent job state, background scheduling and automated failure recovery.</li>
        <li>Implemented a long-term memory and retrieval architecture indexing 1,000+ knowledge base documents and conversations from 6 AI platforms, combining vector search, lexical retrieval, semantic reranking, temporal metadata and incremental indexing.</li>
        <li>Built a supervised execution environment with sandboxed workers, deterministic approval gates, authenticated system access and private context isolation.</li>
        <li>Maintained 107 test, probe and simulation suites across the system.</li>
        <li>Developed desktop applications and custom ESP32-S3 voice and vision firmware with wake-word detection, camera integration and interruptible speech.</li>
        <li>Achieved approximately 1 to 2 seconds to first audio in documented internal use.</li>
      </ul>
      <p>ARIA is reachable through Telegram, Discord, web, Siri, live voice, the wearable and a desktop app. The desktop side has its own entry: <button class="case-jump" type="button" data-id="ariaos">Aria OS</button>.</p>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · Python · Node.js · PostgreSQL · Qdrant · Docker · Electron · ESP32 · MCP</p>`,
    links:[
      {label:'Project website ↗', url:'https://aria.anshulraman.com/', primary:true},
      {label:'Desktop releases ↗', url:'https://github.com/itsramananshul/aria-os-releases'},
      {label:'Wearable firmware ↗', url:'https://github.com/itsramananshul/ARIA-WatcherFirmware'},
      {label:'Wearable web console ↗', url:'https://github.com/itsramananshul/ARIA-WatcherWeb'}
    ]
  },
  chalk: {
    num:'TRACK 04 · INTERACTIVE STEM LEARNING', title:'Chalk: Interactive STEM Notebook',
    oneliner:`<b>Physics equations are slightly less terrifying when you can play with them.</b> An interactive STEM notebook that turns mathematics, physics and chemistry questions into worked derivations, adjustable 3D simulations and narrated explanations.`,
    tags:['TypeScript','Next.js','React','Three.js','mathjs','KaTeX','Gemini','Supabase','Vercel','Python','FFmpeg'],
    body:`
      <h4>Why we built it</h4>
      <p>Physics taught me that understanding an equation and understanding what the equation actually describes are two very different things.</p>
      <p>We wanted to build something that connects the mathematics with an interactive representation of the underlying system.</p>
      <p>Instead of simply reading an explanation, students can change variables, observe what happens and explore why the result changes.</p>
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
    num:'TRACK 05 · GEOSPATIAL SYSTEMS AND DISASTER RESPONSE', title:'Gaslight Maps: Evidence-Aware Disaster Mapping',
    oneliner:`<b>A map should know when it doesn't know.</b> A disaster response mapping system combining aerial imagery, field observations and evidence-aware graph routing to identify potentially usable paths through changing environments.`,
    tags:['Next.js','TypeScript','SwiftUI','MapLibre','OpenStreetMap','GeoTIFF','NodeODM','SQLite','Graphology','Vultr','Docker'],
    body:`
      <h4>Why we built it</h4>
      <p>A conventional map assumes the roads on it still exist and remain usable.</p>
      <p>After a disaster, that assumption can become dangerous.</p>
      <p>We wanted to build a mapping system that incorporates recent aerial imagery and observations from people on the ground, while communicating uncertainty rather than pretending every route is safe.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Combined drone orthomosaics, GeoTIFF imagery and field observations into a shared geospatial platform. The aerial workflow assembled an 18-photo drone survey into a map overlay using NodeODM.</li>
        <li>Built web and native iOS interfaces for collecting and reviewing field information, with separate reporting and verification roles and an observation history.</li>
        <li>Implemented evidence-aware graph routing over OpenStreetMap data, excluding blocked, hazardous and unverified road segments.</li>
        <li>Designed the routing system to return partial or no routes when available evidence cannot establish a valid path.</li>
        <li>Deployed the backend on Vultr.</li>
      </ul>
      <h4>My part</h4>
      <p>This was a team project. I led development of the web and iOS applications, including incident creation, field reporting, aerial imagery uploads and shared incident data.</p>
      <h4>Limits</h4>
      <p>We tested the Cincinnati example from imagery upload through rerouting around a reported closure. Gaslight Maps is a hackathon prototype and has not been validated for live emergency response.</p>
      <h4>Recognition</h4>
      <p>MLH Best Use of Vultr, MakeUC 2026.</p>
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
    num:'TRACK 06 · DEVELOPER TOOLING', title:'AllCode: One Task, Any Coding Agent',
    oneliner:`<b>My coding agents needed to learn how to share.</b> An open-source terminal workspace that carries a coding conversation across different AI coding agents without forcing developers to restart the task.`,
    tags:['TypeScript','Node.js','node-pty','MCP','Vitest','Open Source'],
    body:`
      <video class="case-film" controls playsinline preload="metadata" poster="assets/allcode-launch-light-poster.jpg" aria-label="AllCode launch film">
        <source src="assets/allcode-launch-light.mp4" type="video/mp4">
      </video>
      <h4>Why I built it</h4>
      <p>I regularly switch between different coding agents depending on the problem I'm working on.</p>
      <p>The frustrating part was losing conversation context, task progress or session information whenever I switched tools.</p>
      <p>I wanted one workspace that could preserve the ongoing task while allowing the underlying agent to change.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Built a shared terminal workspace spanning Claude Code, Codex, OpenCode and Hermes.</li>
        <li>Implemented native session tracking, transcript handoffs, atomic persistence and session recovery.</li>
        <li>Developed extensible CLI adapters and approval-based permission controls.</li>
        <li>Added cross-agent task delegation through MCP.</li>
        <li>Published the project under an MIT license, with versioned releases and automated checks.</li>
      </ul>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · Node.js · node-pty · MCP · Vitest</p>`,
    links:[
      {label:'GitHub ↗', url:'https://github.com/itsramananshul/allcode', primary:true},
      {label:'Watch film ↗', url:'assets/allcode-launch-light.mp4'}
    ]
  },
  batch: {
    num:'07 · UNIVERSITY NETWORKING PLATFORM', title:'Batch: A Verified Network for Students',
    oneliner:`<b>I tried building a better internet for college students. Turns out building the software is only half the problem.</b> A verified university networking platform spanning web, iOS and Android, with student verification, messaging, communities, recommendations and encrypted cross-device file transfer.`,
    tags:['TypeScript','Swift','Kotlin','PostgreSQL','Supabase','Docker'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted to give students better access to peers, mentors and opportunities on their own campus, in a place where everyone is verified. I looked at student markets in the US and India along the way, including detailed research covering 180 Indian campuses.</p>
      <h4>Engineering highlights</h4>
      <ul>
        <li>Built a live web application, a native iOS app on the App Store and an Android test build on one independently managed backend, with shared authorization rules so student data is protected consistently on every client.</li>
        <li>Designed institutional email and document verification with private evidence review and malware screening, then built messaging, campus communities, events, mentorship, marketplace and roommate discovery around verified identities.</li>
        <li>Developed a recommendation feed that combines relevant posts with discovery of unfamiliar communities, diversifies what people see and limits distribution of reported content.</li>
        <li>Engineered Batch Drop for encrypted file transfers across devices, plus a separate support and moderation workspace for verification cases, appeals and auditable decisions.</li>
        <li>Built searchable campus discovery from imported Indian and US university directories.</li>
        <li>Established release controls, automated database recovery checks and production monitoring. The launch readiness report recorded 19,108 passing tests and zero failures.</li>
      </ul>
      <h4>Where it stands</h4>
      <p>I presented Batch at UC Startup Weekend in November 2026. Pitch records reported 70 waitlist signups from over 500 link clicks. Those are waitlist registrations, not active users, and a launch readiness report is not the same thing as adoption.</p>
      <h4>Stack</h4>
      <p class="stack-line">TypeScript · Swift · Kotlin · PostgreSQL · Supabase · Docker</p>`,
    links:[{label:'Website ↗', url:'https://batchcampus.com/', primary:true},{label:'App Store ↗', url:'https://apps.apple.com/us/app/batch-campus/id6839378452'}]
  },
  voxvitals: {
    num:'08 · CLINICAL TRIAL MONITORING', title:'VoxVitals: Clinical Trial Monitoring',
    oneliner:`<b>Clinical trial check-ins shouldn't feel like homework when you're already unwell.</b> An AI-assisted clinical trial monitoring prototype combining voice check-ins, physiological sensing and clinician dashboards.`,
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
    num:'09 · DIGITAL HEALTH', title:'HealthGPS: Pediatric Home Monitoring',
    oneliner:`<b>Healthcare shouldn't end the moment someone leaves the clinic.</b> A remote patient monitoring prototype supporting communication between patients, caregivers and healthcare teams.`,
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
    num:'10 · IDENTITY AND ACCESS MANAGEMENT', title:'ATLAS: Identity and Access Platform',
    oneliner:`<b>I had too many accounts across my own applications. Naturally, I built an identity platform.</b> A centralized identity and access management system integrating authentication across 7 applications, built on the open-source authentik identity engine.`,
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
    num:'11 · INFRASTRUCTURE ENGINEERING', title:'Self Hosted Cloud: Production Operations',
    oneliner:`<b>At some point, paying for subscriptions became more annoying than maintaining servers.</b> Independently managed infrastructure for applications, databases, identity, containerized deployments, backups and recovery.`,
    tags:['Linux','Docker','Coolify','PostgreSQL','Supabase','Gitea','Qdrant','n8n'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted direct control over the services my products depend on, including how they are deployed, secured, backed up and recovered.</p>
      <h4>Case study</h4>
      <p>Operate a four-server Batch fleet and supporting personal infrastructure using Linux, Docker and Coolify. Run self-hosted Supabase/PostgreSQL, Gitea, ATLAS, Stalwart mail, Nextcloud, Libredesk, SeaweedFS backups, Qdrant and n8n. Established release pipelines, encrypted offsite database backups, uptime monitoring and automated recovery checks; migrated Batch to independently managed infrastructure and checked database consistency.</p>`,
    links:[]
  },
  ariaos: {
    num:'12 · DESKTOP SYSTEMS AND AI INFRASTRUCTURE', title:'Aria OS: Desktop AI Workspace',
    oneliner:`<b>Because my AI assistant apparently needed its own desktop environment.</b> Desktop clients connecting ARIA with supervised system access, authenticated execution and personal workflows.`,
    tags:['Electron','TypeScript','Next.js','Supabase','GitHub Actions'],
    body:`
      <h4>Why I built it</h4>
      <p>I wanted the assistant to participate in a persistent desktop environment rather than remain confined to individual chat interfaces.</p>
      <h4>Case study</h4>
      <p>Developed an OS-style shell, window management, application registry, local execution worker and workspace-aware data model. Established a release pipeline for Windows and Apple Silicon and Intel macOS packages, with releases v1.0.0 through v1.0.4. Aria OS is the desktop surface of <button class="case-jump" type="button" data-id="aria">ARIA</button>, which has the full story.</p>`,
    links:[{label:'Releases ↗', url:'https://github.com/itsramananshul/aria-os-releases', primary:true}]
  },
  speechlens: {
    num:'13 · LOCAL AI AND PRIVACY', title:'SpeechLens: Local Transcription',
    oneliner:`<b>Your microphone. Your computer. Your transcription.</b> A local speech transcription application supporting CPU and GPU execution.`,
    tags:['Python','Flask','Whisper','PyTorch','JavaScript'],
    body:`
      <h4>Why I built it</h4>
      <p>Audio recordings can contain sensitive personal or professional information, and transcription should not necessarily require uploading them to a remote service.</p>
      <h4>Case study</h4>
      <p>Built a Whisper transcription workflow with GPU detection, CPU fallback, queued files, model selection, automatic language detection, transcript editing and multiple export formats. The browser interface communicates with a local backend rather than sending recordings to a third-party transcription service.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/SpeechLens', primary:true}]
  },
  tutor: {
    num:'14 · ADAPTIVE LEARNING SYSTEMS', title:'Personal AI Programming Tutor',
    oneliner:`<b>Apparently, learning programming also had to become a programming project.</b> An AI-assisted tutoring system exploring conversational programming instruction and personalized explanations.`,
    tags:['C++','Conversational AI','Self-directed Learning'],
    body:`
      <h4>Why I built it</h4>
      <p>During my second semester at UC, I struggled to follow some C++ explanations in class. I wanted a learning environment where I could interrupt with questions, revisit unfamiliar ideas and work through concepts independently.</p>
      <h4>Case study</h4>
      <p>Developed a personal tutoring workflow around conversational instruction, follow-up questions and concept exploration. The purpose was to learn the language, rather than simply receive completed solutions.</p>`,
    links:[]
  },
  esprouter: {
    num:'15 · EMBEDDED NETWORKING', title:'ESP8266 Secure Router',
    oneliner:`<b>How much networking can you fit inside a tiny microcontroller?</b> An embedded networking project using an ESP8266 to implement configurable wireless connectivity and routing.`,
    tags:['C++','Arduino','ESP8266','lwIP'],
    body:`
      <h4>Case study</h4>
      <p>Built upstream station connectivity, a protected access point and network address translation, with configuration stored on the device. Added a browser management portal and firmware configuration workflows so the device can be administered without recompiling it for every change. A low-cost embedded networking experiment, not a certified enterprise router.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/esp8266-secure-ap-router', primary:true}]
  },
  emo: {
    num:'16 · ROBOTICS AND HARDWARE INTEGRATION', title:'EMO Robot: Custom Device Integration',
    oneliner:`<b>The robot already had a personality. I wanted it to have a few more capabilities.</b> A custom Bluetooth control and voice integration experiment for a desktop robot.`,
    tags:['Python','FastAPI','Bluetooth LE','Voice'],
    body:`
      <h4>Case study</h4>
      <p>Developed a FastAPI and Bluetooth LE interface to communicate with the robot and experimented with a custom voice-service integration. Validated the control and voice behavior on the physical hardware.</p>`,
    links:[]
  },
  habitfuel: {
    num:'17 · PERSONAL ANALYTICS AND WELLNESS', title:'HabitFuel: Routines and Wellness',
    oneliner:`<b>I tried to make tracking habits more interesting than forgetting to track them.</b> A personal wellness and habit analytics application.`,
    tags:['JavaScript','Supabase','ATLAS SSO'],
    body:`
      <h4>Case study</h4>
      <p>Built daily routine tracking, goal management, calorie logging and progress reports on Supabase, with centralized sign-in through ATLAS. Designed to consolidate routine and wellness information in one workspace.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/habitfuel', primary:true}]
  },
  loopin: {
    num:'18 · SOCIAL COMPUTING', title:'LoopIn: Social Platform Prototype',
    oneliner:`<b>An experiment in making online communities feel a little more connected.</b> A social computing prototype built using Next.js and Supabase.`,
    tags:['Next.js','TypeScript','Supabase','PostgreSQL'],
    body:`
      <h4>Case study</h4>
      <p>Developed a Next.js and Supabase product with a social feed, account flows, media storage and database access policies. A prototype exploring social interaction and privacy, not a launched network.</p>`,
    links:[]
  },
  keyhole: {
    num:'19 · PRIVACY AND CREDENTIAL MANAGEMENT', title:'Keyhole: Self-Hosted Password Vault',
    oneliner:`<b>I wanted a password manager that fit the rest of my self-hosted setup.</b> A customized Vaultwarden interface and repeatable container deployment.`,
    tags:['Vaultwarden','Docker','CSS'],
    body:`
      <h4>Case study</h4>
      <p>Extended Vaultwarden's compatible web vault with custom interface branding and a Docker packaging workflow. This is customization and deployment engineering on an existing password-vault engine, not a newly invented cryptographic storage system.</p>`,
    links:[{label:'GitHub ↗', url:'https://github.com/itsramananshul/vaultwarden-keyhole', primary:true}]
  },
  unispec: {
    num:'20 · OPEN SOURCE DEVELOPER TOOLING', title:'UniSpec: Open Source Contributions',
    oneliner:`<b>Sometimes the best thing to build is an improvement to something someone else already built.</b> Open-source contributions to a Rust specification-driven development tool, including 2 merged pull requests.`,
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
    num:'21 · MULTI-FAITH LEARNING', title:'Auriva AI: Multi-Faith Learning and Reflection',
    oneliner:`<b>An experiment in making complex texts easier to explore through conversation.</b> An AI-assisted learning application exploring multiple scripture sources and voice interaction.`,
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
    num:'22 · ACADEMIC PLATFORM', title:'GradIntel: Academic Performance Platform',
    oneliner:`<b>Sometimes calculating your GPA is more stressful than the exam itself.</b> An academic planning and GPA simulation platform integrating course data, grade scenarios and AI-assisted academic guidance.`,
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
    num:'23 · FINTECH', title:'Credix: Personal Budgeting Prototype',
    oneliner:`<b>Understanding where your money went shouldn't require detective work.</b> A personal finance and budgeting prototype exploring transaction synchronization and automated categorization.`,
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
    num:'24 · OUTREACH AUTOMATION', title:'ReachOut: Job Outreach Experiment',
    oneliner:`<b>Job applications are already enough work. I wanted to see which parts software could make easier.</b> A developer experiment exploring job discovery and organized outreach workflows.`,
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
    num:'25 · LOCAL VOICE AI', title:'AI Phone Agent: Local Voice AI System',
    oneliner:`<b>What happens when you give an AI a phone number? I wanted to find out.</b> An experimental voice agent connecting phone calls with speech recognition, language models and synthesized responses.`,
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
    num:'26 · ENGINEERING DESIGN', title:'EV3 Autonomous Robot: UC Engineering Design Project',
    oneliner:`<b>The first few prototypes taught us more about what didn't work than what did.</b> An autonomous robotics project developed using state-machine control and iterative physical testing.`,
    tags:['LabVIEW','LEGO Mindstorms EV3','Sensors','State Machine','ENED1002C'],
    body:`
      <h4>What we built</h4>
      <p>A robot for UC's engineering design course that navigates a line track, detects and grabs a bin by weight classification, and delivers it to the correct drop zone.</p>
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
    num:'27 · SYSTEMS', title:'Python Banking & ATM System',
    oneliner:`<b>One of my earlier experiments in making software remember things correctly.</b> A console banking application with persistent records and transaction handling.`,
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
    num:'28 · SYSTEMS', title:'Python Bus Booking System',
    oneliner:`<b>Even a small booking system has a surprising number of things that can go wrong.</b> An early reservation system involving seat tracking, persistence and booking logic.`,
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
    num:'29 · AI HARDWARE', title:'AI-Integrated Medicine Dispensing Machine',
    oneliner:`<b>An early experiment in connecting hardware, software and a practical everyday problem.</b> A connected medication dispensing prototype exploring identity verification and caregiver notifications.`,
    tags:['AI Hardware','Facial Recognition','IoT','ENED'],
    body:`
      <h4>What it does</h4>
      <p>The idea was to help people living with Alzheimer's and dementia keep track of scheduled doses, and to give caregivers better visibility.</p>
      <ul>
        <li>4-person team prototype: a smart dispenser that verifies the patient, delivers the scheduled dose, and notifies caregivers.</li>
        <li>Camera-based facial recognition verifies the patient before dispensing, reducing the chance of a wrong-patient dose in the prototype.</li>
        <li>Automated alerts to caregivers, with an emergency call trigger explored in the prototype.</li>
        <li>Explores medication adherence, caregiver burden, and patient safety. A prototype, not a certified medical device.</li>
      </ul>`,
    links:[]
  },
  rat: {
    num:'30 · SECURITY LAB', title:'Remote Access Security Lab',
    oneliner:`<b>A controlled lab for understanding how remote access software can be abused, and how to defend against it.</b> Permission-based, isolated and kept to a learning environment.`,
    tags:['Kali Linux','Metasploit','Defensive Analysis'],
    body:`
      <h4>What I studied</h4>
      <ul>
        <li>How remote access tools take advantage of system permissions on Android and Windows, examined only inside an isolated lab.</li>
        <li>The permission weaknesses involved, documented alongside mitigation steps.</li>
        <li>Responsible practice: the final deliverable was a set of ethical-use guidelines and mitigation steps.</li>
      </ul>`,
    links:[]
  },
  wifi: {
    num:'31 · SECURITY LAB', title:'Wi-Fi Security Testing Device',
    oneliner:`<b>A small ESP8266 device for studying how wireless networks hold up under stress.</b> Built and tested in a controlled, permission-based environment.`,
    tags:['ESP8266','Aircrack-ng','Wireless Security'],
    body:`
      <h4>What I built</h4>
      <ul>
        <li>A portable tool for evaluating known 802.11 weaknesses and how resilient a network is to forced disconnections.</li>
        <li>A controlled test of how devices respond to look-alike networks, covering 20+ connection attempts.</li>
        <li>A congestion experiment using 50+ simultaneous beacon signals to study wireless limits.</li>
      </ul>`,
    links:[{label:'View LinkedIn post ↗', url:'https://www.linkedin.com/posts/anshulraman06_hardware-embeddedsystems-developerjourney-activity-7422510046862835712-nYUH', primary:true}]
  },
  phish: {
    num:'32 · SECURITY LAB', title:'Phishing Awareness Simulation',
    oneliner:`<b>A local simulation for studying why phishing works and which defenses help stop it.</b> Run entirely inside a secure lab, with the focus on user awareness and protection.`,
    tags:['Social Engineering','MFA','User Defense'],
    body:`
      <h4>What I learned</h4>
      <ul>
        <li>How social engineering tactics work in practice, recreated in a secure local lab.</li>
        <li>Mitigation: MFA enforcement, user awareness training and email filtering policies.</li>
      </ul>`,
    links:[]
  }
};
