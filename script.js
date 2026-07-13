const dynamicPhrases = [
  "certificate lifecycle automation before expiry becomes an outage",
  "KMS and HSM-backed key custody for signing and encryption",
  "mTLS paths across APIs, microservices, and Kubernetes workloads",
  "Java, GoLang, C#, and Python services with operational ownership",
  "zero-incident environment launches with health checks and rollback",
  "tier-one livesite dashboards, RCA, runbooks, and recovery loops"
];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Cloud Platform / Distributed Services)",
    location: "Chicago, IL",
    dates: "Mar 2025 - Present",
    bullets: [
      "Achieved sub-second latency for 1K+ daily users by architecting highly available distributed Python/FastAPI services and third-party API integrations with fault tolerance, automated retries, timeout control, and rate limiting.",
      "Secured service-to-service communication across APIs, microservices, and Kubernetes workloads by managing the complete certificate lifecycle (requests, issuance, validation, deployment, renewal, rotation, revocation, and expiration monitoring) and enforcing mutual TLS.",
      "Protected private keys and secrets by integrating services with cloud KMS and HSM-backed key stores for signing, encryption, and token validation (JWT, OAuth 2.0, OpenID Connect), enforcing key rotation, access controls, audit logging, and separation of duties.",
      "Sustained mission-critical, tier-one livesite operations by engineering containerized services with monitoring, structured logging, dashboards, automated retries, and automated recovery, and by building GoLang automation tooling that reduced operational toil.",
      "Raised release velocity and quality by leading feature design reviews, coding standards, CI/CD automation, and test coverage, and driving consensus on major design changes across platform, infrastructure, and ML teams."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Backend / Cloud Services)",
    location: "Chicago, IL",
    dates: "Aug 2023 - Mar 2025",
    bullets: [
      "Cut page load time 30% for 10K+ users by architecting scalable, object-oriented backend services and REST APIs on cloud infrastructure with attention to versioning, interoperability, and long-term maintainability.",
      "Ensured zero-incident launches into new deployment environments by provisioning infrastructure, confirming service dependencies, validating health checks, and testing failover and rollback paths before routing production traffic.",
      "Eliminated outages caused by expired credentials by automating certificate provisioning, renewal, and rotation through CI/CD and infrastructure-as-code workflows with expiration monitoring and alerting, reducing manual intervention.",
      "Shipped features through the full SDLC in an Agile, cross-functional environment via CI/CD automation (GitHub Actions), containerized deployment, unit and integration testing, and routine security updates with minimal customer impact."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Java / Distributed Systems)",
    location: "",
    dates: "Apr 2018 - Aug 2023",
    bullets: [
      "Delivered 40% faster API responses and 99.99% uptime by architecting cloud-native Java and C#/.NET microservices for large-scale, highly distributed enterprise platforms serving mission-critical business workflows.",
      "Configured and maintained trust infrastructure, including root and intermediate certificate authorities, certificate chains, and trust stores, applying TLS 1.2/1.3, X.509, RSA, ECC, AES-GCM, and SHA-2 to protect data in transit and authenticate workloads.",
      "Resolved production certificate-chain errors, hostname mismatches, expired certificates, TLS handshake failures, and trust-store misconfigurations through deep debugging and root cause analysis across distributed environments.",
      "Strengthened performance, security, and maintainability by applying SOLID design, dependency injection, async I/O, and secure coding standards with relational database persistence layers, backed by automated test pipelines adopted across teams.",
      "Sustained tier-one livesite operations by participating in on-call incident triage, root cause analysis, and operational reviews; led code reviews, mentored peers, and authored runbooks and technical documentation."
    ]
  }
];

const projects = [
  {
    name: "HireLoop",
    category: "platform",
    kicker: "GoLang backend",
    description: "Concurrent GoLang REST backend with goroutine-based parallelism, explicit error handling, service contracts, and distributed-systems design.",
    tags: ["GoLang", "REST", "Concurrency"],
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    name: "CME MDP 3.0 Multicast Feed Handler",
    category: "systems",
    kicker: "C++ market data",
    description: "Low-latency C++ multicast market-data feed handler applying high-performance networking, binary protocol parsing, and stream processing discipline.",
    tags: ["C++", "UDP", "Systems"],
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    name: "Voting App on Kubernetes",
    category: "platform",
    kicker: "Kubernetes ops",
    description: "Containerized application showing Kubernetes deployment patterns, workload separation, service orchestration, and repeatable cloud operations.",
    tags: ["Kubernetes", "Docker", "DevOps"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    name: "Real-time Stock Market Analysis Pipeline",
    category: "platform",
    kicker: "Streaming platform",
    description: "Kafka-based real-time analysis pipeline moving market data through producers, consumers, storage, and query layers for operational analytics.",
    tags: ["Kafka", "Python", "AWS"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    name: "Character Device Driver",
    category: "systems",
    kicker: "Kernel interface",
    description: "Linux character device driver implementation focused on device-level programming, user/kernel boundaries, and low-level reliability fundamentals.",
    tags: ["Linux", "Kernel", "C"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    name: "EXPOS Experimental Operating System",
    category: "systems",
    kicker: "Operating systems",
    description: "Experimental operating system work covering process behavior, memory concepts, low-level execution, and systems debugging foundations.",
    tags: ["OS", "Systems", "C"],
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    name: "16-Bit RISC Processor",
    category: "systems",
    kicker: "Computer architecture",
    description: "Hardware lab project implementing processor concepts across instruction flow, datapath behavior, and digital design tradeoffs.",
    tags: ["RISC", "Hardware", "Architecture"],
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    name: "Oxide HV",
    category: "systems",
    kicker: "Rust virtualization",
    description: "Rust systems project exploring hypervisor concepts and low-level architecture with a deployed technical walkthrough.",
    tags: ["Rust", "Systems", "Virtualization"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    name: "AgentStore / AskMyStore",
    category: "agents",
    kicker: "LangGraph orchestration",
    description: "LangGraph orchestration platform coordinating specialized agents, stateful workflows, tool use, and production-style interface behavior.",
    tags: ["LangGraph", "Python", "Agents"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    name: "AgentFlow",
    category: "agents",
    kicker: "Agent SDK",
    description: "Agent orchestration project focused on tool calling, handoffs, structured workflows, and governed automation patterns.",
    tags: ["OpenAI", "Agents", "Tools"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    name: "LangChain Chat with Search",
    category: "agents",
    kicker: "RAG and tools",
    description: "Conversational search application using LangChain patterns for retrieval, search tools, context management, and API integration.",
    tags: ["LangChain", "RAG", "Search"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    name: "MCP Tool Integrations",
    category: "agents",
    kicker: "Model Context Protocol",
    description: "MCP-based integrations connecting LLM agents to external tools and APIs through explicit, governed service interfaces.",
    tags: ["MCP", "Python", "Tooling"],
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    name: "TradeSentinel",
    category: "platform",
    kicker: "Risk analytics",
    description: "Market intelligence interface with analytics dashboards, live deployment polish, and production-style user experience.",
    tags: ["React", "Analytics", "Markets"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    name: "Movie Recommendation Systems",
    category: "apps",
    kicker: "IEEE publication",
    description: "Comparative study of recommendation systems using feature engineering, evaluation, and model comparison, published through IEEE.",
    tags: ["ML", "Research", "Recommendations"],
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: {
      label: "Certificate",
      href: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
    }
  },
  {
    name: "STRANGERS",
    category: "apps",
    kicker: "React application",
    description: "React application with live deployment, interface state management, and product-style frontend delivery.",
    tags: ["React", "Frontend", "Deployment"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    name: "Pitch Perfect",
    category: "apps",
    kicker: "iOS app",
    description: "iOS application exploring audio capture, transformation, playback, and mobile interaction patterns.",
    tags: ["iOS", "Swift", "Audio"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    name: "Tic Tac Toe",
    category: "apps",
    kicker: "Android app",
    description: "Android game project demonstrating mobile UI, application state handling, and gameplay logic.",
    tags: ["Android", "Mobile", "Game"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

function startTypewriter() {
  const target = document.querySelector("#typewriter");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = dynamicPhrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    target.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 28 : 54;
    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      delay = 1450;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % dynamicPhrases.length;
      delay = 280;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  if (!list) return;

  list.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-card">
          <div class="experience-meta">
            <h3>${item.company}</h3>
            <p class="role">${item.role}</p>
            <p>${item.location ? `${item.location} | ` : ""}${item.dates}</p>
          </div>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project, index) => {
      const isHidden = filter !== "all" && project.category !== filter;
      const accent = ["#64f4df", "#8b7cff", "#ffb45f", "#7cf0a5", "#ff7894"][index % 5];
      return `
        <article class="project-card${isHidden ? " is-hidden" : ""}" style="--accent: ${accent}">
          <span class="project-kicker">${project.kicker}</span>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="tag-list">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
            ${project.extra ? `<a href="${project.extra.href}" target="_blank" rel="noreferrer">${project.extra.label}</a>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function animateMetrics() {
  const metrics = document.querySelectorAll(".metric-number");
  if (!metrics.length) return;

  const run = (node) => {
    const value = Number(node.dataset.count || "0");
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(value * eased).toString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  metrics.forEach((metric) => run(metric));
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupCanvas() {
  const canvas = document.querySelector("#platform-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = ["rgba(100, 244, 223, 0.72)", "rgba(139, 124, 255, 0.58)", "rgba(255, 180, 95, 0.58)", "rgba(124, 240, 165, 0.58)"];
  let width = 0;
  let height = 0;
  let packets = [];

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const laneCount = Math.min(8, Math.max(4, Math.floor(window.innerHeight / 130)));
    packets = Array.from({ length: laneCount * 9 }, (_, index) => ({
      lane: index % laneCount,
      x: Math.random() * width,
      speed: (0.48 + Math.random() * 0.7) * window.devicePixelRatio,
      size: (1.7 + Math.random() * 2.1) * window.devicePixelRatio,
      color: colors[index % colors.length],
      drift: Math.random() * 60 * window.devicePixelRatio
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    const laneCount = Math.min(8, Math.max(4, Math.floor(window.innerHeight / 130)));

    packets.forEach((packet, index) => {
      const laneGap = height / (laneCount + 1);
      const y = laneGap * (packet.lane + 1) + Math.sin((packet.x + packet.drift) / 180) * 18 * window.devicePixelRatio;
      if (!reduceMotion) packet.x += packet.speed;
      if (packet.x > width + 40) packet.x = -40;

      ctx.beginPath();
      ctx.arc(packet.x, y, packet.size, 0, Math.PI * 2);
      ctx.fillStyle = packet.color;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(Math.max(0, packet.x - 82 * window.devicePixelRatio), y);
      ctx.lineTo(packet.x, y);
      ctx.strokeStyle = packet.color.replace("0.", "0.1");
      ctx.lineWidth = window.devicePixelRatio;
      ctx.stroke();

      if (index % 5 === 0) {
        ctx.beginPath();
        ctx.arc(packet.x, y, packet.size * 3.2, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(100, 244, 223, 0.06)";
        ctx.lineWidth = window.devicePixelRatio;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  startTypewriter();
  renderExperience();
  renderProjects();
  setupFilters();
  animateMetrics();
  setupReveal();
  setupCanvas();
});
