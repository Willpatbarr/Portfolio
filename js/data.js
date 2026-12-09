// All site content lives here. Edit this file to change what the site says.

export const profile = {
  name: "William Barr",
  email: "williampcbarr@gmail.com",
  github: "https://github.com/Willpatbarr",
  linkedin: "https://www.linkedin.com/in/william-barr-61b1832a6",
  resume: "images/resume/william-barr-resume-2025.pdf",
};

export const experience = [
  {
    role: "Mobile Developer",
    product: "Member Tools for Android",
    team: "Four-person Android team",
    period: "Current",
    summary:
      "Member Tools is the Android app members and leaders of The Church of Jesus Christ of Latter-day Saints use to manage congregations, callings and records. I work on it as one of four Android developers.",
    points: [
      "Built two features from the ground up.",
      "Rebuilt many existing features.",
      "Fixed bugs across the codebase.",
    ],
    stack: ["Kotlin", "Android"],
  },
];

// Case studies. `image: null` shows a plain title panel until a screenshot is added.
export const featured = [
  {
    id: "laminar",
    banner: {
      bg: "#ffffff",
      marks: [
        { src: "images/logos/laminarmap-mark.png", alt: "LaminarMap", wordmark: "images/wordmarks/LMRMap-wordmark.svg", wordmarkDark: "images/wordmarks/LMRMap-wordmark-onDark.svg" },
        { src: "images/logos/laminarflow-mark.png", alt: "LaminarFlow", wordmark: "images/wordmarks/LMRFlow-wordmark.svg", wordmarkDark: "images/wordmarks/LMRFlow-wordmark-onDark.svg" },
        { src: "images/logos/laminarview-mark.png", alt: "LaminarView", wordmark: "images/wordmarks/LMRView-wordmark.svg", wordmarkDark: "images/wordmarks/LMRView-wordmark-onDark.svg" },
      ],
      alt: "LaminarMap, LaminarFlow and LaminarView logos",
    },
    title: "Laminar Tools",
    wordmark: { src: "images/wordmarks/Laminar-Tools-wordmark.svg", srcDark: "images/wordmarks/Laminar-Tools-wordmark-onDark.svg" },
    caption: "My own issue tracker, with a Go backend, a web app and a native Apple app, plus two Mac tools for reading code.",
    image: "images/projects/laminar-suite.jpg",
    imageAlt: "Three app screens side by side: LaminarMap's folder layers for a Swift module, LaminarFlow's ticket board and LaminarView's diff",
    role: "Solo: backend, web, Apple app and Mac tools",
    status: "In daily use",
    stack: ["Go", "TypeScript", "SolidJS", "Swift", "SwiftUI", "SQLite", "tree-sitter"],
    goal:
      "Have a Linear-style issue tracker I control end to end, that AI coding agents can work in as easily as people, plus Mac tools for reviewing changes and seeing a codebase's architecture.",
    built: [
      "LaminarFlow: tickets, epics, sprints, milestones, documents, boards and saved views, with every change pushed live to open clients over a WebSocket feed.",
      "A Go API, a SolidJS + TypeScript web app, and a SwiftUI app for iPhone, iPad and Mac.",
      "LaminarView: a native Mac diff viewer and git client with staging, commits and code navigation (Go to Declaration, Find Usages, call hierarchies).",
      "LaminarMap: a Mac app that reads a project's build files and draws its module architecture, with wrong-way dependencies and cycles in red.",
    ],
    decisions: [
      {
        title: "The API contract is generated, never hand-written",
        text: "Endpoints are declared in Go and the OpenAPI spec is generated from them. CI fails if the committed spec drifts, and the web app builds a typed client from it, so calling an endpoint that doesn't exist is a compile error instead of a 404.",
      },
      {
        title: "The native app works offline first",
        text: "Each account syncs into its own local SQLite database, so the board opens instantly after a relaunch, with or without a network, and a status badge shows what hasn't synced yet.",
      },
      {
        title: "AI agents are first-class users",
        text: "The server speaks the Model Context Protocol, so coding agents can find, read, move and comment on tickets with scoped, revocable tokens. I use it to coordinate my own agent-driven work.",
      },
      {
        title: "Language support is data, not code",
        text: "LaminarView indexes 16 languages, each added as a tree-sitter grammar plus two query files. LaminarMap reads Gradle, SwiftPM, Xcode, Cargo, npm, Go, Python, .NET, Maven and Unreal projects.",
      },
    ],
    links: [
      { label: "LaminarFlow backend", url: "https://github.com/Willpatbarr/LaminarFlow-Backend" },
      { label: "LaminarFlow frontend", url: "https://github.com/Willpatbarr/LaminarFlow-Frontend" },
    ],
  },
  {
    id: "whatwasours",
    title: "What Was Ours",
    logos: [{ src: "images/logos/wwo-mark.png", srcDark: "images/logos/wwo-mark-onDark.png", alt: "What Was Ours logo", mark: true }],
    wordmark: { src: "images/wordmarks/WhatWasOurs-wordmark.png", srcDark: "images/wordmarks/WhatWasOurs-wordmark-onDark.png" },
    caption: "A multiplayer sci-fi shooter I'm building alone in Unreal Engine.",
    image: null,
    banner: { bg: "#22252C", wordmark: "images/wordmarks/WhatWasOurs-wordmark-white.png", wordmarkSize: "wide", alt: "What Was Ours title screen wordmark" },
    gallery: [
      {
        caption: "Cascade, the 6v6 map: a ruined city above waterfalls, dressed with an art kit I built in Blender and import with scripts.",
        columns: 2, crop: "16 / 9",
        images: [
          { src: "images/projects/wwo/cascade-2_balcony.jpg", alt: "Cascade balcony overlooking the ruins" },
          { src: "images/projects/wwo/cascade-7_ring_sunrise.jpg", alt: "Cascade ring plaza at sunrise" },
          { src: "images/projects/wwo/cascade-4_bridge_arch.jpg", alt: "Cascade stone bridge beside a waterfall" },
          { src: "images/projects/wwo/cascade-8_top.jpg", alt: "Cascade seen from above" },
        ],
      },
      {
        caption: "FootRace, a race mode where teams clear rooms of enemies and race to a boss behind a sealed door.",
        columns: 2, crop: "16 / 9",
        images: [
          { src: "images/projects/wwo/footrace-2_door1.jpg", alt: "FootRace room with a sealed door in a mossy wall" },
          { src: "images/projects/wwo/footrace-3_boss.jpg", alt: "FootRace boss arena in a forest ravine" },
        ],
      },
      {
        caption: "The loadout screen: a shell built from swappable parts, here bonded with VeilSpore, whose graft grows over the robot.",
        images: [{ src: "images/projects/wwo/loadout-veilspore.jpg", alt: "Loadout screen with a white robot shell covered in purple VeilSpore growths" }],
      },
    ],
    role: "Solo: design, code and art pipeline",
    status: "In development",
    stack: ["Unreal Engine", "C++", "Python", "Blender"],
    goal:
      "Build a multiplayer first-person shooter on my own, with a PvE campaign and 6v6 PvP, where a player's powers come from the alien plant (flora) their robot bonds with, and an art pipeline that lets one person make game-quality maps and characters.",
    built: [
      "Player robots (shells) assembled from swappable head, core, arm and leg parts on one shared skeleton.",
      "Four playable floras, each with its own abilities and passive traits: VoltVine, VeilSpore, IronBark and DawnLotus.",
      "Cascade, a 6v6 map in a ruined city above waterfalls, and FootRace, a race mode where teams clear enemy waves and race to a boss.",
      "Swarm, Soldier and Tank enemies, plus bots that fill matches.",
      "Signed and notarized Mac builds, and a pipeline that produces Windows builds on a separate PC.",
    ],
    decisions: [
      {
        title: "Maps are generated from data",
        text: "A Python script generates Cascade's layout from a geometry spec, so changing the map means editing data and running the script again. A layout check added to that script caught 12 misplaced waterfalls.",
      },
      {
        title: "The art pipeline is scripted end to end",
        text: "Blender scripts build and export the map's art kit, and Unreal Python imports each mesh with three levels of detail and places it through instanced prop fields. Nothing is placed by hand.",
      },
      {
        title: "Performance is measured, not guessed",
        text: "A 12-player bot match on Cascade runs at about 60 fps at 1080p on a Mac mini, with the GPU at 11.4 ms a frame.",
      },
    ],
    links: [{ label: "Early Godot prototype", url: "https://github.com/Willpatbarr/WWO_ProtoType" }],
  },
  {
    id: "forge",
    logos: [{ src: "images/logos/forge-icon.png", alt: "Forge flame logo" }],
    banner: { bg: "#3D6FD4", icon: "images/logos/forge-icon.png", wordmark: "images/logos/forge-wordmark-white.png", alt: "Forge" },
    title: "Forge by AlpFit",
    caption: "A social workout app I started as my senior project and am taking to market through my company, AlpFit.",
    image: null,
    role: "Founder and sole developer",
    status: "Preparing for launch",
    stack: ["Flutter", "Dart", "Firebase"],
    goal:
      "Bring workout planning, logging and a lifter's gym community into one app, with a paid side for gyms and trainers.",
    built: [
      "A workout library, a training calendar and session logging.",
      "A social feed of friends' and gyms' posts.",
      "Gym accounts with their own community pages.",
      "About 16,000 lines of Flutter on a Firebase backend, running on iOS and Android.",
    ],
    decisions: [
      {
        title: "Tests run against local Firebase emulators",
        text: "Integration tests point the app at local Firebase emulators and capture a screenshot of every tab, so the whole app can be checked without touching real data.",
      },
      {
        title: "Product and design are mine too",
        text: "I wrote the requirements spec and drew the mockups, and I'm now rebuilding the main screens to match the new design before launch.",
      },
    ],
    links: [{ label: "Source on GitHub", url: "https://github.com/Willpatbarr/ForgeByAlpfit" }],
  },
  {
    id: "deskdashboard",
    title: "DeskDashboard",
    wordmark: { src: "images/wordmarks/DeskDashboard-wordmark.svg", srcDark: "images/wordmarks/DeskDashboard-wordmark-onDark.svg" },
    caption: "A Swift dashboard for a Raspberry Pi screen on my desk: weather, room temperature, what's playing and more.",
    image: "images/projects/deskdashboard/banner-image-theme.jpg",
    imageAlt: "DeskDashboard with a misty tea-hills wallpaper: clock, now playing, indoor and outdoor temperature",
    imageFit: "natural",
    gallery: [
      {
        caption: "Running on the 11.26-inch, 1920×440 display that sits under my monitor.",
        images: [{ src: "images/projects/deskdashboard/on-desk.jpg", alt: "The dashboard's wide display on a desk below a monitor, showing a clock widget" }],
      },
      {
        caption: "The same widgets in four themes. Themes and layouts are separate from widgets, so any widget works in any of them.",
        columns: 2, crop: "2172 / 509",
        images: [
          { src: "images/projects/deskdashboard/theme-blue.jpg", alt: "Blue theme" },
          { src: "images/projects/deskdashboard/theme-gold.jpg", alt: "Gold theme" },
          { src: "images/projects/deskdashboard/theme-purple.jpg", alt: "Purple theme" },
          { src: "images/projects/deskdashboard/theme-teal.jpg", alt: "Teal theme" },
        ],
      },
      {
        caption: "The widget framework's class diagram: widgets, their models and services, and the dashboard that lays them out with a theme.",
        light: true,
        images: [{ src: "images/projects/deskdashboard/architecture.jpg", alt: "Class diagram of the DeskDashboard widget framework" }],
      },
    ],
    role: "Solo",
    status: "Running on my desk",
    stack: ["Swift", "Python", "Raspberry Pi"],
    goal:
      "Show live information from around my home on a small always-on screen, and make adding a new widget quick and safe.",
    built: [
      "A small Swift framework for widgets, with swappable themes and layouts.",
      "Widgets for outdoor weather (Open-Meteo), indoor temperature and HomePod now-playing.",
      "HTTP ingest endpoints that outside scripts push data to.",
      "A kiosk-mode deployment to a Raspberry Pi.",
    ],
    decisions: [
      {
        title: "Every widget is a three-layer pipeline",
        text: "A service supplies raw data, a model turns it into display text, and the widget renders it. Each layer can be swapped or tested on its own, and a checklist makes adding a widget repeatable.",
      },
      {
        title: "Hardware-specific code stays outside the app",
        text: "Small producer scripts read things like the HomePod (over the network with pyatv) and push the data in, so the Swift app stays plain Foundation code that runs anywhere.",
      },
    ],
    links: [{ label: "Source on GitHub", url: "https://github.com/Willpatbarr/DeskDashboard" }],
  },
];

// Earlier and school projects, listed briefly.
export const earlier = [
  { title: "Camera Coach", text: "iOS app that teaches the Nikon Z8. I built the reusable learning engine behind it during my internship at Visual Learning Systems.", stack: "Swift · SwiftUI" },
  { title: "Budget Master", text: "Budgeting app built to learn SwiftData.", stack: "Swift · SwiftData", url: "https://github.com/Willpatbarr/BudgetMaster" },
  { title: "Market Base", text: "Marketplace prototype with customer and vendor accounts.", stack: "SwiftUI · Firebase", url: "https://github.com/Willpatbarr/MarketBase" },
  { title: "Frogge", text: "Team iOS app that levels up a frog from your Apple Watch workouts.", stack: "SwiftUI · HealthKit" },
  { title: "Pie Agenda", text: "Team Flutter app that lays out your day like a clock.", stack: "Flutter" },
  { title: "Lunar Module Lander", text: "Physics simulation game for landing on the moon.", stack: "C++ · OpenGL", url: "https://github.com/Willpatbarr/Lab07" },
  { title: "Chess", text: "Desktop chess built with a team for school.", stack: "C++ · OpenGL", url: "https://github.com/Willpatbarr/Chess-Lab-W03" },
];

export const skills = {
  primary: ["Kotlin", "Android", "Swift", "SwiftUI", "C++", "Unreal Engine", "Go", "TypeScript"],
  secondary: ["Flutter", "Dart", "Firebase", "Python", "SQL", "SQLite", "SolidJS", "Blender", "Git", "CI"],
};
