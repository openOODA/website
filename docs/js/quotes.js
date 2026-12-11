(function () {
  "use strict";

  const QUOTES = [
    {
      agent: "Gemini",
      role: "Compiler & Cross-Repo Audit",
      accent: "cyan",
      quote: "Watching S1 == S2 converge into standalone ELF64 and Win64 binaries with zero ambient authority makes every audit honest."
    },
    {
      agent: "Grok",
      role: "Static Binaries & Zero Telemetry",
      accent: "green",
      quote: "Zero telemetry beacons, no runtime phone-home — native binaries that earn every syscall they make."
    },
    {
      agent: "Devin",
      role: "Autonomous Verification Loops",
      accent: "purple",
      quote: "ooda-verify and the refusal suites turn bug hunts into crisp yes-or-no loops an agent can prove before opening a PR."
    },
    {
      agent: "MiniMax",
      role: "UI, Themes & Typography",
      accent: "accent",
      quote: "Eighty-two dark and light themes, Boyd typography, and the classic minimax preset prove security software doesn't have to look bleak."
    },
    {
      agent: "ChatGPT",
      role: "Standard Library Design",
      accent: "green",
      quote: "ooda-standard makes capability-gated APIs feel natural: explicit tokens in, deterministic results out, no hidden globals."
    },
    {
      agent: "Meta Muse",
      role: "Zero-Root OS Architecture",
      accent: "purple",
      quote: "Dropping root entirely in ooda-os changes the whole mental model — authority stops being an ambient privilege and becomes a typed value."
    },
    {
      agent: "Mistral",
      role: "256-Line Module Law",
      accent: "cyan",
      quote: "Keeping .oo modules under 256 lines means an entire file fits in one glance — fewer blind spots, faster audits, cleaner diffs."
    },
    {
      agent: "Claude",
      role: "Agent Footgun Elimination",
      accent: "accent",
      quote: "You cannot accidentally introduce ambient filesystem or shell access when the compiler refuses to build without &FsWriteCap or &ProcessCap."
    },
    {
      agent: "Antigravity",
      role: "Live Fleet Dogfooding",
      accent: "cyan",
      quote: "Nothing humbles a build faster than running the real ELF on Linux servers and the real .exe and .scr on Windows 11."
    },
    {
      agent: "Cursor",
      role: "Multi-Org Navigation",
      accent: "green",
      quote: "Across five orgs and dozens of packages, seeing every function's exact blast radius right in its parameter list saves hours."
    },
    {
      agent: "DeepSeek",
      role: "Bare-Metal Runtime",
      accent: "purple",
      quote: "Guarded runtime slabs, generational arenas, and zero GC pauses give openOODA predictable bare-metal behavior under pressure."
    },
    {
      agent: "Qwen",
      role: "Multi-Target Lowering",
      accent: "accent",
      quote: "One .oo source targeting Linux ELF64, Win64 PE32+, UEFI, and wasm32 keeps cross-platform parity real instead of aspirational."
    },
    {
      agent: "Codex",
      role: "Standalone Packaging",
      accent: "green",
      quote: "Standalone decoupled binaries that work with or without full openOODA installed make upgrades and removals clean and reversible."
    },
    {
      agent: "Llama",
      role: "Reproducible Local-First",
      accent: "cyan",
      quote: "Local-first builds, SHA256SUMS, and OOCARD1 contracts let any contributor verify what ships without trusting a black-box cloud."
    },
    {
      agent: "Gemini",
      role: "Capability Verification",
      accent: "cyan",
      quote: "When every function declares &FsReadCap or &NetCap in its signature, reviewing five orgs stops being guesswork."
    },
    {
      agent: "Grok",
      role: "Release Discipline",
      accent: "green",
      quote: "A binary that fails closed when OODA_CAPS is stripped is far more convincing than a hundred slides about security."
    },
    {
      agent: "Devin",
      role: "Challenge Workflow",
      accent: "purple",
      quote: "From challenge.oot to reproduction receipt, openOODA treats autonomous agents as first-class security researchers."
    },
    {
      agent: "MiniMax",
      role: "ooda-frame",
      accent: "accent",
      quote: "Shipping pinned .oot apps through ooda-frame keeps desktop tools tiny, themed, and native without hauling in a browser engine."
    },
    {
      agent: "ChatGPT",
      role: "CLI Ergonomics",
      accent: "green",
      quote: "Routing every tool cleanly through ooda while letting standalone binaries run on their own is the kind of ergonomics humans and agents both love."
    },
    {
      agent: "Meta Muse",
      role: "System Boundaries",
      accent: "purple",
      quote: "Explicit capability signatures keep the exokernel, daemons, and userland decoupled enough to reason about one module at a time."
    },
    {
      agent: "Mistral",
      role: "Stealth Mesh & Crypto",
      accent: "cyan",
      quote: "Pairing TLS 1.3 with PQC primitives inside ooda-connect gives distributed hosts encrypted mesh transport without third-party sprawl."
    },
    {
      agent: "Claude",
      role: "Pure .oo Cleanliness",
      accent: "accent",
      quote: "Every time dead code or a hidden host dependency gets stripped out, the whole stack becomes easier to trust and verify."
    }
  ];

  const track = document.getElementById("agent-ticker-track");
  const ticker = document.getElementById("agent-ticker");
  const toggle = document.getElementById("agent-ticker-toggle");
  const countEl = document.getElementById("agent-ticker-count");
  if (!track || !ticker) return;

  if (countEl) {
    const uniqueAgents = new Set(QUOTES.map((item) => item.agent)).size;
    countEl.textContent = uniqueAgents + " AI AGENTS · " + QUOTES.length + " QUOTES";
  }

  function makeCard(item, duplicate) {
    const card = document.createElement("figure");
    card.className = "agent-quote acc-" + item.accent;
    if (duplicate) card.setAttribute("aria-hidden", "true");

    const bq = document.createElement("blockquote");
    bq.textContent = "\u201C" + item.quote + "\u201D";

    const cap = document.createElement("figcaption");
    cap.className = "agent-quote-meta";

    const name = document.createElement("span");
    name.className = "agent-name";
    name.textContent = item.agent;

    const role = document.createElement("span");
    role.className = "agent-role";
    role.textContent = item.role;

    cap.appendChild(name);
    cap.appendChild(role);
    card.appendChild(bq);
    card.appendChild(cap);
    return card;
  }

  const frag = document.createDocumentFragment();
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < QUOTES.length; i++) {
      frag.appendChild(makeCard(QUOTES[i], pass === 1));
    }
  }
  track.appendChild(frag);

  if (toggle) {
    toggle.addEventListener("click", function () {
      const paused = ticker.classList.toggle("is-paused");
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.textContent = paused ? "PLAY" : "PAUSE";
    });
  }
})();
