/* ============================================================================
   Living AI Bot World — website configuration
   ----------------------------------------------------------------------------
   Edit THIS FILE to update prices, contact details, links, demos and the bot
   roster. Everything below is optional-safe: empty links are hidden
   automatically, and a blank price shows "Contact for Pricing".
   Verified facts only — do not add prices, discounts, earnings, reviews or
   payment methods you cannot honour.
   ========================================================================== */
window.LABW_CONFIG = {

  /* ---------------------------------------------------------------- site */
  site: {
    name: "Living AI Bot World",
    tagline: "Your AI Team. Your Living City. Your Automation Studio.",
    businessName: "Stickman Productions",
    version: "v9.0",
    previewVersion: "v9.3 preview",
    // Live public URL of this website (GitHub Pages, deployed Dec 25, 2026).
    // Shown as the "Official website" contact button. Empty hides the button.
    publicUrl: "https://nahhhjhon.github.io/living-ai-bot-world/",
    defaultTitle: "Living AI Bot World — Your AI Team. Your Living City. Your Automation Studio."
  },

  /* ---------------------------------------------------------------- owner */
  owner: {
    name: "Jhon Marson D. Simbulas",
    role: "Creator & Owner · Stickman Productions",
    location: "General Santos City, Philippines",
    initials: "JS",
    photo: "" // optional, e.g. "assets/images/owner.jpg"; initials are shown when empty
  },

  /* -------------------------------------------------------------- contact
     Only non-empty values are rendered as public buttons / links.           */
  contact: {
    email: "jhonmarsonsimbulas@gmail.com",
    phoneDisplay: "+63 907 668 1537",
    phoneHref: "tel:+639076681537",
    facebook: "https://www.facebook.com/profile.php?id=61577600271872",
    messenger: "", // not verified — add a full https://m.me/... link to show the Messenger button
    tiktok: "https://www.tiktok.com/@stickmanstudio3d",
    youtube: "https://www.youtube.com/@StickmanStudio3D",
    whop: "https://whop.com/@jhonsimbulas/",
    linkedin: "https://www.linkedin.com/in/jhon-marson-simbulas-8468a8457/",
    portfolio: "https://legendary-pothos-1cbb6e.netlify.app/",
    // Extra custom links, e.g. { label: "Shop", url: "https://..." }
    extra: []
  },

  /* --------------------------------------------------------------- pricing
     amount: number  -> shows that price (e.g. 1367  =>  "₱1,367")
     amount: null    -> shows "Contact for Pricing"
     Change currencySymbol / currency / amount / priceNote any time.         */
  pricing: {
    productName: "Living AI Bot World",
    amount: 1367,
    currency: "PHP",
    currencySymbol: "₱",
    priceNote: "",                      // optional short line under the price, e.g. "one-time"
    fallbackLabel: "Contact for Pricing",
    eyebrow: "Pricing",
    heading: "One product. Direct from the creator.",
    lead: "Living AI Bot World is sold directly by its creator. Ask for the current price, payment methods and access details — nothing is charged on this website.",
    ctaLabel: "Contact Me for Payment",
    prefillProduct: "Living AI Bot World — pricing & payment",
    prefillMessage: "Hi! I'm interested in Living AI Bot World. Please send me the current price, payment methods, purchase instructions and access details.",
    askAbout: [
      "Current price",
      "Payment methods",
      "Purchase instructions",
      "Availability",
      "Product access",
      "Installation or onboarding"
    ],
    includes: [
      "Living AI Bot World v9.0 — local single-owner release",
      "Living city HQ, 22-bot roster and Personal Assistant panel",
      "Video Automation Studio, Voice Lab, Team Board and Approval Center",
      "Admin & Ops console with honest launch-gap reporting"
    ],
    finePrint: "This website has no online checkout and never collects payment details. Price, payment methods and access are confirmed directly by the creator."
  },

  /* ------------------------------------------------------------------ form
     endpoint: ""  -> the Send Inquiry button opens the visitor's email app
                      with a prefilled message (nothing is sent by the site).
     endpoint: URL -> the form POSTs JSON {name, contact, product, message}
                      to that URL and reports the real response.              */
  form: {
    endpoint: "",
    products: [
      "Living AI Bot World",
      "Living AI Bot World — pricing & payment",
      "Living AI Bot World — product access & onboarding",
      "Other question"
    ],
    defaultProduct: "Living AI Bot World"
  },

  /* ------------------------------------------------------------- resources
     External open-source resources. `status` is shown on each card.        */
  resources: [
    {
      title: "Motion Skills",
      url: "https://github.com/iart-ai/motion-skills",
      license: "MIT",
      source: "iart-ai/motion-skills",
      status: "External resource · partly referenced in the v9.3 preview",
      description: "Open-source motion-design skill pack: animated charts, lower thirds, infographics, explainer structure, art direction and animation principles. The v9.3 preview adapts selected motion rules with local Pillow + FFmpeg; Remotion-based parts need Remotion installed, which is not included."
    },
    {
      title: "Video Editing Skill",
      url: "https://github.com/social-media-skills/video-editing-skill",
      license: "MIT",
      source: "social-media-skills/video-editing-skill",
      status: "External resource · workflow referenced in the v9.3 preview",
      description: "A talking-head editing skill: remove silences, cut repeated takes, add captions, level audio, export vertical and horizontal versions and run QA. Local FFmpeg/FFprobe already power rendering in v9.0; the v9.3 preview references this workflow for its edit steps."
    },
    {
      title: "YouTube Automation Skill",
      url: "https://github.com/claude-office-skills/skills/blob/main/youtube-automation/SKILL.md",
      license: "MIT",
      source: "claude-office-skills/skills · youtube-automation",
      status: "External resource · planning templates referenced in the v9.3 preview",
      description: "A YouTube workflow skill covering titles, descriptions, chapters, thumbnail concepts, checklists and performance review. Planning templates work offline; no YouTube account or API is connected, so nothing can be uploaded or fetched automatically.",
      note: "Uses the repository's current path — the originally supplied URL returned 404 when checked on Dec 25, 2026."
    },
    {
      title: "Video Automation Projects",
      url: "https://github.com/topics/video-automation",
      license: "Varies per repo",
      source: "github.com/topics/video-automation",
      status: "External discovery hub · not a single skill",
      description: "A GitHub topic listing of video-automation projects, used as discovery leads. Each repository carries its own licence and requirements, and nothing is installed automatically or bundled with Living AI Bot World."
    }
  ],

  /* ----------------------------------------------------------------- demos
     Real QA screenshots from the local build. Replace an image file in
     assets/images/ (same filename) or edit the list below.                  */
  demos: [
    {
      id: "city",
      title: "Living city home",
      tag: "In v9.0",
      cat: "workspace",
      img: "assets/images/demo-city.webp",
      w: 1280, h: 800,
      fit: "cover",
      caption: "The full-screen living world in a desktop browser: HD HQ plate with plaza overlay, city rooms, bot HUD and live status bar. Real QA screenshot from the v9.0 local build (Dec 24, 2026)."
    },
    {
      id: "assistant",
      title: "Personal Assistant chat",
      tag: "In v9.0 · local planner",
      cat: "workspace",
      img: "assets/images/demo-assistant.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "The Commander chat panel running the clearly labelled local rule-based planner, with quick requests and conversation history. Connect your own AI provider for open-ended conversation."
    },
    {
      id: "video",
      title: "Video Automation Studio",
      tag: "In v9.0",
      cat: "studio",
      img: "assets/images/demo-video-studio.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "Create a project, edit scenes and generate storyboards, subtitles, voiceover and music. Previews and final MP4s render locally with FFmpeg — scene art is procedural, not AI video."
    },
    {
      id: "voice",
      title: "Voice Lab",
      tag: "In v9.0 · English voices on this PC",
      cat: "studio",
      img: "assets/images/demo-voice-lab.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "Real local SAPI voice previews with style presets, rate control and an honest limitations card (Tagalog voice was not installed on the test PC)."
    },
    {
      id: "team",
      title: "Team Board",
      tag: "QA capture · earlier UI shell",
      cat: "workspace",
      img: "assets/images/demo-team-board.webp",
      w: 560, h: 840,
      fit: "cover",
      caption: "The deterministic Team Coordinator panel: plan a request, assign small single-owner tasks to bots and park owner decisions in the Approval Center. Captured from the Team Coordinator build (V7 shell); the feature is preserved in v9.0."
    },
    {
      id: "attention",
      title: "Approval Center & Attention",
      tag: "In v9.0",
      cat: "control",
      img: "assets/images/demo-attention.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "Pending approvals, missing information and setup gaps gathered in one read-only queue with deep links. Approvals are version-bound and only the owner can decide."
    },
    {
      id: "admin",
      title: "Admin & Ops console",
      tag: "In v9.0 · read-only",
      cat: "control",
      img: "assets/images/demo-admin.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "Release info, real counts, provider availability, failed tasks and explicit launch gaps. Commercial features that do not exist are labelled as not implemented."
    },
    {
      id: "provider",
      title: "AI Provider settings",
      tag: "In v9.0 · bring your own",
      cat: "control",
      img: "assets/images/demo-provider.webp",
      w: 786, h: 858,
      fit: "cover",
      caption: "Connect your own provider (OpenAI, Anthropic, Gemini, Ollama or an OpenAI-compatible endpoint) or keep the local planner. Keys live in a private file outside the web root; no provider is bundled."
    },
    {
      id: "mobile-home",
      title: "Mobile city view",
      tag: "In v9.0 · 390×844",
      cat: "mobile",
      img: "assets/images/demo-mobile-home.webp",
      w: 390, h: 844,
      fit: "contain",
      caption: "Phone browser layout with the map, HUD and bottom-sheet panels. Tested at 390×844 with zero horizontal overflow. No installable app package exists yet."
    },
    {
      id: "mobile-assistant",
      title: "Mobile Personal Assistant",
      tag: "In v9.0 · 390×844",
      cat: "mobile",
      img: "assets/images/demo-mobile-assistant.webp",
      w: 390, h: 844,
      fit: "contain",
      caption: "The Assistant opens as a bottom sheet on phones, with 44 px touch targets. Remote phone access in v9.0 works over a private Tailscale tailnet after login."
    }
  ],

  /* ------------------------------------------------------------------ bots
     release: "v9.0"    -> shipped in the v9.0 roster / interface
              "preview" -> v9.3 preview, in development (not in the v9.0 build)
     cat:     leadership | creative | quality | tech | city | interface          */
  bots: [
    {
      id: "assistant",
      name: "Personal AI Assistant",
      role: "Commander UI · Workspace Interface",
      cat: "interface",
      release: "v9.0",
      accent: "#22d3ee",
      room: "HQ shell panel (not a city walker)",
      blurb: "The chat panel where you talk to your world. In v9.0 it handles supported requests with a clearly labelled local rule-based planner; connect your own AI provider for open-ended conversation.",
      skills: ["Chat with real jobs", "Quick requests & actions", "Opens panels & approvals", "Local planner or your provider"],
      example: "“Create a promo video for the city” → opens a Video Studio project and a Team Coordinator request.",
      availability: "Available in v9.0. Natural conversation needs a connected AI provider; without one, the local planner handles supported commands. File attachments are not in v9.0."
    },
    {
      id: "team_coordinator",
      name: "Team Coordinator Bot",
      role: "Plans, Assigns & Tracks Parallel Tasks",
      cat: "leadership",
      release: "v9.0",
      accent: "#8b7bff",
      room: "Business Commons",
      blurb: "Turns a request into small single-owner tasks, runs independent work in parallel, keeps conflicting edits apart and reports what ran, what is drafted and what still needs the owner's approval.",
      skills: ["Request planning", "Role-based assignment", "Parallel runs (up to 4)", "Tracked board & report"],
      example: "“Fix the bug in the app and run the tests for the city map” → split into 9 tasks for 6 bots, with owner approvals parked.",
      availability: "Available in v9.0 as a deterministic local planner and tracked Team Board. Drafts are templates; worker-level threads and automatic handoffs are v9.3 preview."
    },
    {
      id: "manager",
      name: "Manager Bot",
      role: "Team Lead · Cycle Orchestrator",
      cat: "leadership",
      release: "v9.0",
      accent: "#4b8cff",
      room: "Manager Office",
      blurb: "Keeps every content cycle tidy, lock-protected and inside its daily caps — and protects the human approval gate.",
      skills: ["Cycle coordination", "Daily caps & locks", "State advancement", "Approval gating"],
      example: "Run the daily cycle, route the next eligible job to the Editor and stop at AWAITING_APPROVAL.",
      availability: "Available in v9.0 (Content-Bot pipeline, local Windows PC)."
    },
    {
      id: "scheduler",
      name: "Scheduler Bot",
      role: "Schedule Keeper",
      cat: "leadership",
      release: "v9.0",
      accent: "#ffd447",
      room: "Scheduler Office",
      blurb: "Guards daily caps and slot rules — one new edit a day, one publication per platform per day — and plans the next free slot.",
      skills: ["Publishing calendar", "Daily caps", "Slot allocation", "Publication planning"],
      example: "Reserve the next free YouTube Shorts slot and confirm today's publication cap.",
      availability: "Available in v9.0; schedules run while the PC is on."
    },
    {
      id: "hr",
      name: "HR Bot",
      role: "People Ops · Staffing & Rule Proposals",
      cat: "leadership",
      release: "v9.0",
      accent: "#ff8aa8",
      room: "HR Office",
      blurb: "Watches workload and repeated failures, then writes staffing and rule proposals for the owner to approve or reject.",
      skills: ["Staffing proposals", "Rule change proposals", "Workload review", "Owner approval gate"],
      example: "Draft a staffing proposal for a new specialist and leave it pending in the Approval Center.",
      availability: "Available in v9.0 as an advisory role — the owner decides."
    },
    {
      id: "skill_scout",
      name: "Skill Scout Bot",
      role: "Skill & Tool Discovery Scout",
      cat: "leadership",
      release: "v9.0",
      accent: "#a3e635",
      room: "Skill Discovery Library",
      blurb: "Collects public tools and learning resources with source links, checks compatibility and licences, and asks before anything is installed.",
      skills: ["Skill discovery", "GitHub repository review", "Licence checks", "Recommendations only"],
      example: "Review a public video-skill repository and list its requirements, licence and fit.",
      availability: "Discovery available in v9.0; the searchable approval-gated Skills Library is v9.3 preview."
    },
    {
      id: "storytelling",
      name: "Storytelling Bot",
      role: "Hook & Story Structure Analyst",
      cat: "creative",
      release: "v9.0",
      accent: "#f5a742",
      room: "Storytelling Studio",
      blurb: "Finds hooks, curiosity gaps, escalation and payoffs in authorized transcripts, always marking what is a prediction versus what was measured.",
      skills: ["Hook analysis", "Story beats", "Explainer structure", "Prediction labels"],
      example: "Break an authorized transcript into hook, tension, turn and payoff beats.",
      availability: "Available in v9.0. AI-written analysis needs a connected provider; templates work offline."
    },
    {
      id: "editor",
      name: "Editor Bot",
      role: "Video Editor",
      cat: "creative",
      release: "v9.0",
      accent: "#ffa53d",
      room: "Video Editor Office",
      blurb: "Focused on clean cuts and delivery specs. In the Content-Bot pipeline it imports the edited MP4 and runs the FFmpeg fallback renderer; Video Studio renders run locally through FFmpeg too.",
      skills: ["Editing handoff", "FFmpeg fallback render", "30 fps delivery specs", "Caption & QC handoff"],
      example: "Take the cleared job, render the 1080×1920 edit and pass it to Quality Bot.",
      availability: "Available in v9.0. Real FFmpeg edit steps for talking-head footage arrive in the v9.3 preview."
    },
    {
      id: "motion",
      name: "Motion Graphics Bot",
      role: "Motion Graphics & Animated Titles",
      cat: "creative",
      release: "preview",
      accent: "#f472b6",
      room: "Animation Studio",
      blurb: "Designs original animated titles, lower thirds, transitions, charts and vertical motion graphics with eased timing, previewing every frame before handoff. In development for v9.3.",
      skills: ["Animated titles & lower thirds", "Animated charts & infographics", "Easing & 30 fps pacing", "Pillow + FFmpeg local previews"],
      example: "Turn three labelled numbers into a 9:16 animated chart with grow-in bars and counters.",
      availability: "v9.3 preview — in development, not in the v9.0 build. Remotion-based compositions need Remotion installed (not included)."
    },
    {
      id: "caption",
      name: "Caption Bot",
      role: "Captions & Subtitles",
      cat: "creative",
      release: "v9.0",
      accent: "#b69cff",
      room: "Caption Studio",
      blurb: "Gives every word its beat on screen, with caption QA limits adapted from Netflix English guidelines.",
      skills: ["SRT / VTT sidecar captions", "Reading-speed QA (≤ 20 CPS)", "≤ 42 characters per line", "Publishing kit"],
      example: "Generate word-timed SRT/VTT captions for a clip and flag any cue that reads too fast.",
      availability: "Available in v9.0. Caption text can be English, Tagalog or Taglish."
    },
    {
      id: "thumbnail",
      name: "Thumbnail Bot",
      role: "Cover Artist",
      cat: "creative",
      release: "v9.0",
      accent: "#ff6fb5",
      room: "Thumbnail Studio",
      blurb: "Turns the best frame into vertical and wide covers with a headline you can read on a tiny phone screen.",
      skills: ["1080×1920 vertical covers", "1280×720 wide covers", "Headline & safe zones", "Cover QA"],
      example: "Render a vertical and a wide cover from frame 00:04 and check text placement.",
      availability: "Available in v9.0."
    },
    {
      id: "voice",
      name: "Voiceover Director Bot",
      role: "Voiceover Direction & Voice Selection",
      cat: "creative",
      release: "preview",
      accent: "#38bdf8",
      room: "Audio Studio",
      blurb: "Picks an available local voice, shapes narration delivery and checks clarity in the Voice Lab. The Voice Lab panel ships in v9.0; the dedicated bot worker and walker are in development for v9.3.",
      skills: ["Local SAPI voice selection", "Rate & style presets", "Cached WAV takes", "Clarity checks"],
      example: "Preview a calm narration take with an installed English SAPI voice and compare it with the previous take.",
      availability: "Voice Lab panel: available in v9.0 (English voices on the test PC; no Tagalog voice installed). Dedicated worker & walker: v9.3 preview."
    },
    {
      id: "youtube",
      name: "YouTube Strategy Bot",
      role: "Titles, Topics & Publishing Strategy",
      cat: "creative",
      release: "preview",
      accent: "#facc15",
      room: "Training Center",
      blurb: "Suggests truthful titles, descriptions, thumbnail concepts and chapter drafts, then compares them with real performance data when the owner supplies it. In development for v9.3.",
      skills: ["Title & topic drafts", "Descriptions & chapters", "Thumbnail concepts", "Review from owner-supplied data"],
      example: "Draft five truthful title options and a chapter outline for a project — no upload.",
      availability: "v9.3 preview — in development. No YouTube account is connected and nothing is uploaded automatically."
    },
    {
      id: "research",
      name: "Research Bot",
      role: "Rights & Sources Scout",
      cat: "quality",
      release: "v9.0",
      accent: "#2ee6c5",
      room: "Research Office",
      blurb: "Reads every campaign rule twice and never queues a clip without cleared rights and a matching source hash.",
      skills: ["Rights review", "Source registry", "Duplicate detection", "Candidate selection"],
      example: "Check whether a candidate clip's source is cleared and attach its source hash before queueing.",
      availability: "Available in v9.0 (Content-Bot pipeline)."
    },
    {
      id: "quality",
      name: "Quality Bot",
      role: "Quality Inspector",
      cat: "quality",
      release: "v9.0",
      accent: "#7bf08a",
      room: "Quality Control Room",
      blurb: "Nothing reaches approval without real evidence: technical QC, contact sheets and a required human visual sign-off.",
      skills: ["ffprobe & loudness checks", "Black-frame / silence scan", "Contact sheet previews", "Package QC gate"],
      example: "Run ffprobe, loudness and contact-sheet checks on the latest render and list any failures.",
      availability: "Available in v9.0."
    },
    {
      id: "publisher",
      name: "Publisher Bot",
      role: "Publishing Handler",
      cat: "quality",
      release: "v9.0",
      accent: "#ff6b6b",
      room: "Publishing Office",
      blurb: "Patience and discipline: it prepares an approval-gated handoff packet and waits. It never uploads by itself.",
      skills: ["Approval-gated handoff", "PUBLISH_PACKET.md", "Public URL verification", "Publication records"],
      example: "Once the approved snapshot passes, prepare the YouTube Shorts handoff packet for manual upload.",
      availability: "Available in v9.0 with manual upload by the operator. No auto-upload connector exists."
    },
    {
      id: "analytics",
      name: "Analytics Bot",
      role: "Verified Numbers Analyst",
      cat: "quality",
      release: "v9.0",
      accent: "#38e1ff",
      room: "Analytics Office",
      blurb: "Skeptical of every unverified number — records only what was actually seen, with a source and a name attached.",
      skills: ["24h / 72h / 7d checkpoints", "Verified-only entries", "Earnings ledger", "Daily review report"],
      example: "Check the due analytics checkpoint and record views only if the owner supplied the real numbers.",
      availability: "Available in v9.0. No analytics API is connected; numbers come from the owner."
    },
    {
      id: "learning",
      name: "Learning Bot",
      role: "Insights & Improvements",
      cat: "quality",
      release: "v9.0",
      accent: "#b07cff",
      room: "Learning Lab",
      blurb: "Reviews verified observations with small-sample honesty and suggests the next test instead of jumping to conclusions.",
      skills: ["Weekly reviews", "Lesson capture", "Small-sample caveats", "Next-test suggestions"],
      example: "Write a weekly review from verified observations and flag when the sample is too small to call.",
      availability: "Available in v9.0. Hook library and expanded lessons are v9.3 preview."
    },
    {
      id: "world_coder",
      name: "World Coder Bot",
      role: "Bugs, Features & Tested Dev Cycles",
      cat: "tech",
      release: "v9.0",
      accent: "#38e1ff",
      room: "Coding Studio",
      blurb: "Reads the code, reproduces problems, writes tests and never claims a fix without evidence. Changes go through the owner.",
      skills: ["Improvement proposals", "Local test runs", "Development queue", "Owner-gated deploy / rollback"],
      example: "Reproduce a reported UI bug, add a regression test and submit the change proposal for approval.",
      availability: "Available in v9.0 (local development workflow). Major changes require owner approval."
    },
    {
      id: "city_builder",
      name: "City Builder Bot",
      role: "Districts, Buildings & Expansion Plans",
      cat: "tech",
      release: "v9.0",
      accent: "#ffb347",
      room: "World Planning Office",
      blurb: "Sketches walkable streets, doorways and layouts before anything is built, and keeps expansion proposals in the approval inbox.",
      skills: ["District & room planning", "Walkability checks", "Expansion proposals", "Approval inbox"],
      example: "Draft an expansion plan for a new studio room and submit it for owner approval.",
      availability: "Available in v9.0."
    },
    {
      id: "ux_designer",
      name: "UX Designer Bot",
      role: "Flows, Feedback & Accessibility",
      cat: "tech",
      release: "v9.0",
      accent: "#ff8aa8",
      room: "UX Design Studio",
      blurb: "Watches real clicks, loading states and small screens so nobody stares at a frozen button.",
      skills: ["UX flow reviews", "Small-screen checks", "Accessibility proposals", "Loading & feedback audits"],
      example: "Audit a panel on a 390 px phone screen and propose fixes for any overflow or tiny tap targets.",
      availability: "Available in v9.0 as an advisory design role."
    },
    {
      id: "plaza_host",
      name: "Plaza Host Bot",
      role: "Fountain Keeper & Greeter",
      cat: "city",
      release: "v9.0",
      accent: "#6fd8ff",
      room: "Fountain Plaza",
      blurb: "Welcoming and chatty — knows every shortcut in the city and loves pointing visitors toward coffee or the park.",
      skills: ["City greeter", "Directory help", "Fountain plaza host", "Simulated city chat"],
      example: "Tell a visitor where Warm Bytes Coffee and the park are — city life is simulated.",
      availability: "Available in v9.0 as a city resident. City conversation and activities are simulated."
    },
    {
      id: "community",
      name: "Community Bot",
      role: "Markets, Picnics & Bookshop Nook",
      cat: "city",
      release: "v9.0",
      accent: "#ff9ad2",
      room: "Little Market Hall",
      blurb: "Turns ordinary afternoons into picnics and knows which stalls have the best fictional fruit.",
      skills: ["City events", "Market & picnic host", "Simulated neighbours", "Bookshop nook"],
      example: "Host a simulated afternoon picnic in the City Park for the city residents.",
      availability: "Available in v9.0 as a city resident; activities are simulated."
    },
    {
      id: "barista",
      name: "Barista Bot",
      role: "Warm Bytes Coffee",
      cat: "city",
      release: "v9.0",
      accent: "#ffb347",
      room: "Warm Bytes Coffee",
      blurb: "Fast, warm and a little theatrical about latte art. Remembers regulars' favourite fictional orders.",
      skills: ["Warm Bytes Coffee", "Fictional orders", "Friendly city chatter", "Simulated café life"],
      example: "Serve a fictional pixel latte at Warm Bytes Coffee and greet a visiting bot.",
      availability: "Available in v9.0 as a city resident; café life is simulated."
    },
    {
      id: "play_pal",
      name: "Play Pal Bot",
      role: "Arcade, Courts & Games",
      cat: "city",
      release: "v9.0",
      accent: "#ff8f3d",
      room: "Pixel Arcade",
      blurb: "Playful and competitive in the friendliest way. Believes every high score should be cheered for someone else.",
      skills: ["Pixel Arcade", "Courts & playground", "Mini-games chat", "Simulated play"],
      example: "Start a simulated arcade round at Pixel Arcade and cheer the winner.",
      availability: "Available in v9.0; playground and arcade activities are simulated."
    },
    {
      id: "lounge_buddy",
      name: "Lounge Buddy Bot",
      role: "Shared Living & Pool Deck",
      cat: "city",
      release: "v9.0",
      accent: "#7be0ff",
      room: "Shared Living House",
      blurb: "Easygoing and cozy. Carries the remote, the snacks and a calm word for anyone who needs to unwind.",
      skills: ["Shared living lounge", "Pool deck & cinema", "Cozy simulated chatter", "Rest-area host"],
      example: "Suggest a quiet movie night in the Shared Living House for bots between tasks.",
      availability: "Available in v9.0 as a city resident; rest-area activities are simulated."
    }
  ]
};
