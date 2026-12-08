// All site content lives here. Edit this file to change what the site says.

export const profile = {
  name: "William Barr",
  role: "Software Engineer",
  email: "williampcbarr@gmail.com",
  github: "https://github.com/Willpatbarr",
  linkedin: "https://www.linkedin.com/in/william-barr-61b1832a6",
  resume: "images/resume/william-barr-resume-2025.pdf",
};

// Professional experience, newest first.
export const experience = [
  {
    id: "member-tools",
    role: "Mobile Developer",
    product: "Member Tools for Android",
    org: "Four-person Android team",
    period: "Current",
    summary:
      "I ship features in Member Tools, the Android app used by members and leaders of The Church of Jesus Christ of Latter-day Saints to manage congregations, callings and records. It is a production app with a very large user base.",
    points: [
      "Built two features from the ground up.",
      "Rebuilt many existing features as part of a small team that owns the whole app.",
      "Fixed bugs across the codebase.",
    ],
    stack: ["Kotlin", "Android"],
  },
];

// Big projects, shown large on the home page. `cover` is used until there is an image.
export const featured = [
  {
    id: "whatwasours",
    title: "What Was Ours",
    tagline: "A multiplayer sci-fi shooter in Unreal Engine",
    kind: "Game · Personal",
    image: null,
    cover: { bg: "#1f2a24", fg: "#c9e3a6", mark: "WWO" },
    summary:
      "A first-person looter shooter with a PvE story campaign and 6v6 PvP. Players are combat robots called shells that bond with alien flora, and each flora gives them their abilities, traits and look.",
    details: [
      "What Was Ours began as a Godot prototype and moved to Unreal Engine, where it is now a full game project with its own maps, modes, enemies, weapons and art pipeline.",
      "Players build their shell from swappable head, core, arm and leg parts on one shared skeleton, then bond with a flora. Four floras are playable: VoltVine (electric vines), VeilSpore (fog and poison), IronBark (the bastion) and DawnLotus (a healer whose healing fuels burst damage).",
      "Cascade, the 6v6 map, is a ruined city above waterfalls. A Python script generates its layout from a geometry spec, and a Blender-built art kit dresses it. Meshes come in with three levels of detail and are placed through instanced prop fields, so a 12-player bot match holds about 60 fps on a Mac mini.",
      "The game also has FootRace, a race-style mode where teams clear enemy waves and race to a boss, plus Swarm, Soldier and Tank enemies with bot AI. Mac builds are signed and notarized, and a separate pipeline produces Windows builds.",
    ],
    highlights: [
      "Unreal Engine gameplay systems in C++",
      "Procedural map layout from a geometry spec",
      "Blender → Unreal art pipeline with LODs, written in Python",
      "Signed and notarized Mac builds, plus a Windows build pipeline",
    ],
    stack: ["Unreal Engine", "C++", "Python", "Blender"],
    links: [
      { label: "Early Godot prototype", url: "https://github.com/Willpatbarr/WWO_ProtoType" },
    ],
  },
  {
    id: "laminar",
    title: "Laminar Suite",
    tagline: "A project tracker and developer tools: LaminarFlow, LaminarView and LaminarMap",
    kind: "Tools · Personal",
    image: "images/projects/laminarflow-board.jpg",
    imageAlt: "LaminarFlow's native Mac app showing a kanban board of tickets",
    cover: { bg: "#13202e", fg: "#8fb8e6", mark: "LMR" },
    summary:
      "LaminarFlow is a Linear-style issue tracker with a Go backend, a web app and a native Apple app. LaminarView and LaminarMap are native Mac apps for reviewing code changes and mapping a codebase's architecture.",
    details: [
      "LaminarFlow is a full issue tracker: tickets, epics, sprints, milestones, documents, boards and saved views. The Go backend declares every endpoint in code and generates an OpenAPI spec from it. CI fails if the spec drifts, and the Solid + TypeScript web app builds a typed client from that spec, so calling an endpoint that doesn't exist is a compile error.",
      "Changes reach every open client live over a WebSocket feed. The native SwiftUI app for iPhone, iPad and Mac works offline first: each account syncs into its own local SQLite database, so the board opens instantly with or without a network.",
      "The server also speaks the Model Context Protocol, so AI coding agents can find, read, move and comment on tickets with scoped, revocable tokens. I use it to coordinate my own agent-driven work.",
      "LaminarView is a native Mac diff viewer and git client with side-by-side diffs, staging and a symbol index built on tree-sitter for 16 languages (Go to Declaration, Find Usages, call hierarchies). LaminarMap reads a project's build files across Gradle, SwiftPM, Xcode, Cargo, npm, Go, Python, .NET, Maven and Unreal, and draws the module architecture with bad dependencies and cycles marked in red.",
    ],
    highlights: [
      "Go API with a generated OpenAPI contract enforced in CI",
      "Offline-first SwiftUI client with a SQLite sync engine",
      "MCP server so AI agents can work tickets",
      "Tree-sitter code index across 16 languages",
    ],
    stack: ["Go", "TypeScript", "SolidJS", "Swift", "SwiftUI", "SQLite", "tree-sitter"],
    links: [
      { label: "LaminarFlow backend", url: "https://github.com/Willpatbarr/LaminarFlow-Backend" },
      { label: "LaminarFlow frontend", url: "https://github.com/Willpatbarr/LaminarFlow-Frontend" },
    ],
  },
  {
    id: "forge",
    title: "Forge by AlpFit",
    tagline: "A social workout app for lifters and their gyms",
    kind: "Mobile · Senior project",
    image: null,
    cover: { bg: "#3D6FD4", fg: "#ffffff", mark: "FORGE", icon: "images/projects/forge-icon.png" },
    summary:
      "Forge is a cross-platform workout app where lifters plan and log workouts, follow friends and join their gym's community. It started as my senior project and is now the first product of AlpFit, my own company.",
    details: [
      "Forge combines a workout planner, a training calendar and a social feed. Users build workouts in their library, schedule them on a calendar, log sessions and share progress with friends and their gym.",
      "Gyms get their own accounts and community pages, which opens a paid side of the product for gyms and trainers.",
      "The app is about 16,000 lines of Flutter on a Firebase backend. Integration tests run against local Firebase emulators and capture a screenshot of every tab. A redesign of the main screens is underway as Forge heads toward launch.",
    ],
    highlights: [
      "Cross-platform Flutter app on Firebase",
      "Social feed, gym communities and a workout calendar",
      "Integration tests against local Firebase emulators",
      "Product, requirements and UI design owned end to end",
    ],
    stack: ["Flutter", "Dart", "Firebase"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/Willpatbarr/ForgeByAlpfit" },
    ],
  },
  {
    id: "deskdashboard",
    title: "DeskDashboard",
    tagline: "A widget dashboard for a Raspberry Pi desk display",
    kind: "Hardware + Swift · Personal",
    image: null,
    cover: { bg: "#2b2f3a", fg: "#f2c879", mark: "DESK" },
    summary:
      "A Swift dashboard that runs on a Raspberry Pi screen on my desk, showing the weather, the room temperature, what's playing on my HomePod and more, with swappable themes and layouts.",
    details: [
      "DeskDashboard is a small Swift framework for building widgets. Each widget is a three-layer pipeline: a service that supplies the data, a model that turns raw values into display text, and a widget that renders it. Each layer can be swapped and tested on its own.",
      "Some data is pulled, like the outdoor weather from Open-Meteo. Some is pushed to the dashboard's HTTP ingest endpoints by small producer scripts, like HomePod now-playing info read over the network with pyatv, and indoor temperature.",
      "Themes and layouts are separate from widgets, so the same widgets can be arranged and styled differently, and the whole thing deploys to a Raspberry Pi in kiosk mode.",
    ],
    highlights: [
      "Layered widget architecture (service → model → widget)",
      "Push and pull data sources over HTTP",
      "Runs in kiosk mode on a Raspberry Pi",
    ],
    stack: ["Swift", "Python", "Raspberry Pi"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/Willpatbarr/DeskDashboard" },
    ],
  },
];

// Earlier and school projects, shown as a compact grid.
export const earlier = [
  {
    id: "camera-coach",
    title: "Camera Coach",
    tagline: "Interactive iOS app that teaches the Nikon Z8",
    kind: "iOS · Internship",
    image: "images/projects/camera-coach.png",
    summary:
      "An iOS app that teaches the Nikon Z8 through interactive tutorials and guided simulations. During my internship at Visual Learning Systems I built the Visual Learning Engine that powers it, so the same interactive lessons can be reused in other apps.",
    stack: ["Swift", "SwiftUI"],
  },
  {
    id: "budgetmaster",
    title: "Budget Master",
    tagline: "A simple budgeting app built on SwiftData",
    kind: "iOS · Personal",
    image: "images/projects/budgetmaster.png",
    summary:
      "A budgeting tool for adding, categorizing and tracking expenses, built to explore Apple's SwiftData persistence framework.",
    stack: ["Swift", "SwiftUI", "SwiftData"],
    links: [{ label: "Source on GitHub", url: "https://github.com/Willpatbarr/BudgetMaster" }],
  },
  {
    id: "marketbase",
    title: "Market Base",
    tagline: "A prototype marketplace on Firebase",
    kind: "iOS · Personal",
    image: "images/projects/marketbase.png",
    summary:
      "A buying-and-selling marketplace prototype with separate customer and vendor accounts, built with SwiftUI and Google Firebase.",
    stack: ["Swift", "SwiftUI", "Firebase"],
    links: [{ label: "Source on GitHub", url: "https://github.com/Willpatbarr/MarketBase" }],
  },
  {
    id: "frogge",
    title: "Frogge",
    tagline: "Workout tracking with HealthKit and a frog that levels up",
    kind: "iOS · Team",
    image: "images/projects/frogge.jpeg",
    summary:
      "An iOS app that reads workouts from Apple Watch through HealthKit and levels up a frog for each workout type.",
    stack: ["Swift", "SwiftUI", "HealthKit"],
  },
  {
    id: "pie-agenda",
    title: "Pie Agenda",
    tagline: "A day planner shaped like a clock",
    kind: "Mobile · Team",
    image: "images/projects/pie-agenda.webp",
    summary:
      "A Flutter app for iOS and Android, built with a student team, that lays out your day as a pie chart marked like a clock.",
    stack: ["Dart", "Flutter"],
  },
  {
    id: "lunar-lander",
    title: "Lunar Module Lander",
    tagline: "A physics simulator for landing on the moon",
    kind: "Desktop · School",
    image: "images/projects/lunar-lander.png",
    summary:
      "A physics-based desktop game where you control a lunar module's descent, modeling velocity, gravity and thrust in real time.",
    stack: ["C++", "OpenGL"],
  },
  {
    id: "chess",
    title: "Chess",
    tagline: "Desktop chess built with a team",
    kind: "Desktop · School",
    image: "images/projects/chess.png",
    summary: "A desktop chess game in C++ and OpenGL, built with a team for school.",
    stack: ["C++", "OpenGL"],
  },
];

export const skills = [
  { group: "Languages", items: ["Swift", "Kotlin", "C++", "Go", "TypeScript", "Dart", "Python", "C#", "SQL"] },
  { group: "Mobile", items: ["Android", "SwiftUI", "Flutter", "HealthKit", "SwiftData"] },
  { group: "Web & backend", items: ["Go", "SolidJS", "REST / OpenAPI", "WebSockets", "Firebase", "SQLite"] },
  { group: "Games & 3D", items: ["Unreal Engine", "Godot", "Blender", "OpenGL"] },
  { group: "Practices", items: ["Code review", "CI", "Automated testing", "Architecture docs", "AI-assisted development"] },
];

export const allProjects = [...featured, ...earlier];
