document.addEventListener("DOMContentLoaded", () => {
  // Set current copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll styling
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile navigation toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Service category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Pre-fill proposal form when clicking a service CTA
  const serviceSelect = document.getElementById("serviceSelect");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll(".service-cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.dataset.service;
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      contactSection?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        document.getElementById("fullName")?.focus();
      }, 450);
    });
  });

  // AI Insights modal reader
  const articles = {
    "deterministic-ai": {
      category: "Applied AI · Architecture",
      title: "Beyond Basic Chatbots: Why Deterministic Data Layers Matter in AI",
      paragraphs: [
        "Most early enterprise AI deployments try to shove spreadsheets, pricing tables, and KPI databases into standard vector chunking pipelines. While semantic embeddings work well for narrative policies and handbooks, they fail reliably at arithmetic, filtering, and multi-row aggregation.",
        "At DataDuo, we advocate for hybrid architectures: route unstructured documents to vector/keyword search, while keeping numerical and operational datasets inside deterministic SQL or analytics engines.",
        "When the language model generates structured queries instead of guessing numbers from text chunks, teams cut hallucination risk dramatically while maintaining full auditability."
      ]
    },
    "ats-resumes": {
      category: "Career Strategy · Tech Roles",
      title: "How Hiring Teams Evaluate AI & Analytics Resumes",
      paragraphs: [
        "Recruiters and engineering managers spend seconds scanning a resume for clear signal. Listing twenty buzzwords in a skills block rarely differentiates candidates anymore.",
        "What stands out immediately is quantified scope: what problem existed, which concrete architecture or analytical method you built, and what measurable outcome changed (latency, accuracy, revenue, or hours saved).",
        "DataDuo's Resume Writing and Resume Review services restructure your experience around crisp impact statements and clean ATS parsing so your strongest work actually reaches the interview stage."
      ]
    },
    "seo-analytics": {
      category: "Growth & Analytics · SEO",
      title: "Combining Technical SEO with Analytics for Lean Teams",
      paragraphs: [
        "Paid acquisition costs keep climbing, making clean organic search infrastructure one of the highest-leverage channels for growing startups, SaaS teams, and non-profits.",
        "Instead of chasing disconnected vanity keywords, DataDuo pairs technical site health (crawl structure, semantic HTML, Core Web Vitals, schema markup) with search analytics to target high-intent queries.",
        "The result is a compounding content and discovery engine backed by transparent reporting rather than guesswork."
      ]
    }
  };

  const articleModal = document.getElementById("articleModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeArticleModal = document.getElementById("closeArticleModal");
  const modalContactBtn = document.getElementById("modalContactBtn");

  document.querySelectorAll(".insight-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = articles[btn.dataset.article];
      if (!data || !articleModal) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join("");
      articleModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  const hideArticleModal = () => {
    if (!articleModal) return;
    articleModal.hidden = true;
    document.body.style.overflow = "";
  };

  closeArticleModal?.addEventListener("click", hideArticleModal);
  modalContactBtn?.addEventListener("click", hideArticleModal);
  articleModal?.addEventListener("click", (e) => {
    if (e.target === articleModal) hideArticleModal();
  });

  // Proposal form handler
  const proposalForm = document.getElementById("proposalForm");
  const proposalModal = document.getElementById("proposalModal");
  const closeProposalModal = document.getElementById("closeProposalModal");
    const briefPreview = document.getElementById("briefPreview");
    const copyBriefBtn = document.getElementById("copyBriefBtn");
    const mailtoBtn = document.getElementById("mailtoBtn");
    const whatsappProposalBtn = document.getElementById("whatsappProposalBtn");

    proposalForm?.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = document.getElementById("serviceSelect").value;
      const mode = document.getElementById("modeSelect").value;
      const details = document.getElementById("details").value.trim();

      const briefText = [
        `DataDuo Service Inquiry`,
        `-----------------------`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Format: ${mode}`,
        ``,
        `Project / Coaching Brief:`,
        `${details}`
      ].join("\n");

      if (briefPreview) briefPreview.textContent = briefText;
      if (whatsappProposalBtn) {
        whatsappProposalBtn.href = `https://wa.me/916289982030?text=${encodeURIComponent(briefText)}`;
      }
      if (mailtoBtn) {
        const subject = encodeURIComponent(`[DataDuo Inquiry] ${service} - ${name}`);
        const body = encodeURIComponent(briefText);
        mailtoBtn.href = `mailto:dataduo23@gmail.com?subject=${subject}&body=${body}`;
      }

    if (proposalModal) {
      proposalModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  });

  copyBriefBtn?.addEventListener("click", async () => {
    if (!briefPreview) return;
    try {
      await navigator.clipboard.writeText(briefPreview.textContent);
      copyBriefBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBriefBtn.textContent = "Copy Brief";
      }, 2000);
    } catch {
      copyBriefBtn.textContent = "Select & Copy Above";
    }
  });

  const hideProposalModal = () => {
    if (!proposalModal) return;
    proposalModal.hidden = true;
    document.body.style.overflow = "";
  };

  closeProposalModal?.addEventListener("click", hideProposalModal);
  proposalModal?.addEventListener("click", (e) => {
    if (e.target === proposalModal) hideProposalModal();
  });

  // Escape key closes open modals and chat panel
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideArticleModal();
      hideProposalModal();
      closeChatPanel();
    }
  });

  // =========================================================
  // Floating Website Knowledge-Base Chatbot -> WhatsApp Route
  // =========================================================
  const WHATSAPP_NUMBER = "916289982030";
  const buildWhatsAppUrl = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const SYNONYMS = {
    cv: "resume",
    resumes: "resume",
    ats: "resume",
    cost: "pricing",
    price: "pricing",
    fees: "pricing",
    fee: "pricing",
    rate: "pricing",
    rates: "pricing",
    charge: "pricing",
    charges: "pricing",
    quote: "pricing",
    budget: "pricing",
    ml: "ai",
    llm: "ai",
    genai: "ai",
    gpt: "ai",
    chatbot: "ai",
    data: "analytics",
    kpi: "analytics",
    kpis: "analytics",
    dashboard: "analytics",
    dashboards: "analytics",
    ngo: "nonprofit",
    nonprofits: "nonprofit",
    "non-profit": "nonprofit",
    kolkata: "location",
    remote: "location",
    where: "location",
    address: "location",
    contact: "whatsapp",
    call: "whatsapp",
    phone: "whatsapp",
    email: "whatsapp",
    hire: "process",
    start: "process",
    book: "process",
    timeline: "pricing",
    turnaround: "pricing"
  };

  const STOPWORDS = new Set([
    "a", "an", "and", "are", "about", "can", "do", "does", "for", "from",
    "how", "i", "in", "is", "it", "me", "my", "of", "on", "or", "tell",
    "the", "to", "what", "when", "where", "which", "who", "with", "you", "your"
  ]);

  const DATA_DUO_KB = [
    {
      id: "overview",
      title: "About DataDuo",
      keywords: ["dataduo", "company", "about", "founded", "2023", "mission", "who"],
      answer:
        "DataDuo (founded in 2023) bridges Data Science, Applied AI, Business Analytics & IT Consulting with Career Development & Executive Coaching.\n\nWe turn operational data into decision-ready insight for mission-driven teams and help professionals advance their careers globally."
    },
    {
      id: "all-services",
      title: "All 10 Services",
      keywords: ["services", "service", "offer", "offering", "list", "all", "help"],
      answer:
        "DataDuo offers 10 core services across two tracks:\n\n• Tech & Analytics: Business Analytics, IT Consulting, Technical Writing, SEO, and Non-profit Consulting.\n• Career & Education: Resume Writing, Resume Review, Career Development Coaching, Executive Coaching, and Educational Consulting."
    },
    {
      id: "analytics-ai",
      title: "Business Analytics & Applied AI",
      keywords: ["analytics", "business", "ai", "science", "sql", "duckdb", "reporting", "predictive", "forecasting"],
      answer:
        "Our Business Analytics & Applied AI practice transforms raw operational data into clear KPIs, predictive insights, and decision-ready reporting. We emphasize deterministic data layers (SQL/analytics engines alongside search) so numbers never get hallucinated."
    },
    {
      id: "it-consulting",
      title: "IT Consulting",
      keywords: ["it", "consulting", "technology", "cloud", "architecture", "strategy", "roadmap", "workflow"],
      answer:
        "Under IT Consulting, we provide practical technology strategy, AI workflow adoption, cloud architecture guidance, and modern tooling roadmaps tailored for startups, growing teams, and enterprises."
    },
    {
      id: "tech-writing-seo",
      title: "Technical Writing & SEO",
      keywords: ["technical", "writing", "documentation", "docs", "whitepaper", "api", "seo", "search", "organic", "traffic"],
      answer:
        "We produce crisp system documentation, AI product guides, whitepapers, and API references (Technical Writing), alongside data-backed technical SEO audits and organic search strategies built for lean teams."
    },
    {
      id: "nonprofit",
      title: "Non-profit Consulting",
      keywords: ["nonprofit", "impact", "charity", "mission", "social", "lean"],
      answer:
        "DataDuo advises mission-driven non-profits on data strategy, digital operations, and practical technology choices designed to maximize social impact on lean budgets."
    },
    {
      id: "resume",
      title: "Resume Writing & Resume Review",
      keywords: ["resume", "writing", "review", "linkedin", "recruiter", "job", "headline", "profile", "callback"],
      answer:
        "We craft ATS-optimized resumes from scratch or overhaul existing ones around quantifiable impact—plus line-by-line Resume Reviews and LinkedIn profile positioning so recruiters immediately spot your value. Typical turnaround is 2–3 business days."
    },
    {
      id: "coaching",
      title: "Career, Executive & Educational Coaching",
      keywords: ["career", "coaching", "executive", "leadership", "mentorship", "interview", "educational", "upskilling", "curriculum"],
      answer:
        "Our Career Development, Executive, and Educational Consulting tracks provide 1-on-1 roadmaps for breaking into Data Science & AI, interview prep, AI-transformation leadership advisory, and structured upskilling paths."
    },
    {
      id: "pricing",
      title: "Pricing & Turnaround",
      keywords: ["pricing", "custom", "quote", "turnaround", "days", "time", "duration", "retainer"],
      answer:
        "DataDuo works on transparent, custom quotes ('Contact for pricing') with no bloated retainers. Resume & LinkedIn deliverables typically complete in 2–3 business days; analytics and consulting timelines are scoped upfront during discovery."
    },
    {
      id: "location",
      title: "Location & Availability",
      keywords: ["location", "availability", "hybrid", "online", "worldwide", "india", "person"],
      answer:
        "DataDuo is based in the Greater Kolkata Area (India) and serves clients remotely worldwide as well as in-person locally."
    },
    {
      id: "process",
      title: "How We Work",
      keywords: ["process", "steps", "work", "workflow", "discovery", "proposal"],
      answer:
        "Every engagement follows 3 clear steps:\n1. Discovery & Scope (share your goal via WhatsApp, our form, or LinkedIn).\n2. Tailored Plan & Pricing (clear scope, timeline, and quote).\n3. Execution & Delivery (remote or in-person checkpoints through sign-off)."
    },
    {
      id: "whatsapp",
      title: "Contact & Direct WhatsApp",
      keywords: ["whatsapp", "reach", "message", "linkedin", "chat", "talk"],
      answer:
        "You can reach DataDuo directly on WhatsApp at +91 62899 82030, by email at dataduo23@gmail.com, or via linkedin.com/company/dataduo-official."
    }
  ];

  const tokenize = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((t) => t && !STOPWORDS.has(t))
      .map((t) => SYNONYMS[t] || t);

  const queryKnowledgeBase = (queryText) => {
    const tokens = tokenize(queryText);
    if (!tokens.length) {
      return {
        title: "DataDuo Assistant",
        answer:
          "Tell me what you're looking for—such as Business Analytics, AI/IT Consulting, Resume Writing, or Career Coaching—and I can answer from our knowledge base or route your query straight to our WhatsApp (+91 62899 82030)."
      };
    }

    let bestEntry = null;
    let bestScore = 0;

    for (const entry of DATA_DUO_KB) {
      let score = 0;
      const titleLower = entry.title.toLowerCase();
      const answerLower = entry.answer.toLowerCase();

      for (const tok of tokens) {
        if (entry.keywords.includes(tok)) score += 3;
        else if (entry.keywords.some((k) => k.includes(tok) || tok.includes(k))) score += 2;
        if (titleLower.includes(tok)) score += 2;
        if (answerLower.includes(tok)) score += 1;
      }

      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore >= 2) {
      return bestEntry;
    }

    return {
      title: "Direct Consultation",
      answer:
        "Great question! While I don't have a specific preset article for that exact detail on this page, DataDuo offers customized solutions across AI, Data Analytics, IT Consulting, and Career Advisory. Click below to send this exact question straight to our team on WhatsApp (+91 62899 82030) for a direct reply."
    };
  };

  const chatPanel = document.getElementById("chatPanel");
  const chatToggle = document.getElementById("chatToggle");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatWaAll = document.getElementById("chatWaAll");
  const autoRouteWa = document.getElementById("autoRouteWa");
  const chatHistory = [];

  const updateFullChatWhatsAppLink = () => {
    if (!chatWaAll) return;
    if (!chatHistory.length) {
      chatWaAll.href = buildWhatsAppUrl(
        "Hi DataDuo, I have a question from your website (dataduo.vercel.app)."
      );
      return;
    }
    const transcript = chatHistory
      .map((item) => `• ${item}`)
      .join("\n");
    chatWaAll.href = buildWhatsAppUrl(
      `Hi DataDuo, here is my inquiry from your website:\n${transcript}`
    );
  };

  const appendChatMessage = (role, text, waQueryText = null) => {
    if (!chatMessages) return;
    const bubble = document.createElement("div");
    bubble.className = `chat-msg ${role === "user" ? "chat-msg-user" : "chat-msg-bot"}`;

    const bodySpan = document.createElement("div");
    bodySpan.textContent = text;
    bubble.appendChild(bodySpan);

    if (role === "bot" && waQueryText) {
      const waLink = document.createElement("a");
      waLink.className = "chat-wa-inline";
      waLink.href = buildWhatsAppUrl(
        `Hi DataDuo, I asked on your website: "${waQueryText}"\nPlease help me with this.`
      );
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Send this query to WhatsApp →";
      bubble.appendChild(waLink);
    }

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const openChatPanel = () => {
    if (!chatPanel || !chatToggle) return;
    chatPanel.hidden = false;
    chatToggle.setAttribute("aria-expanded", "true");
    if (chatMessages && chatMessages.children.length === 0) {
      appendChatMessage(
        "bot",
        "Hi! I'm the DataDuo Assistant. Ask me anything about our 10 services, pricing, AI consulting, or coaching—and route any query straight to our WhatsApp (+91 62899 82030)."
      );
    }
    setTimeout(() => chatInput?.focus(), 50);
  };

  const closeChatPanel = () => {
    if (!chatPanel || !chatToggle) return;
    chatPanel.hidden = true;
    chatToggle.setAttribute("aria-expanded", "false");
  };

  chatToggle?.addEventListener("click", () => {
    if (chatPanel?.hidden) openChatPanel();
    else closeChatPanel();
  });

  chatClose?.addEventListener("click", closeChatPanel);

  const handleUserQuery = (rawText) => {
    const query = rawText.trim();
    if (!query) return;

    chatHistory.push(query);
    updateFullChatWhatsAppLink();
    appendChatMessage("user", query);

    const match = queryKnowledgeBase(query);
    appendChatMessage("bot", match.answer, query);

    if (autoRouteWa?.checked) {
      const url = buildWhatsAppUrl(
        `Hi DataDuo, I asked on your website: "${query}"\n\n(Assistant topic: ${match.title})`
      );
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!chatInput) return;
    const val = chatInput.value;
    chatInput.value = "";
    handleUserQuery(val);
  });

  document.querySelectorAll(".chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chatPanel?.hidden) openChatPanel();
      handleUserQuery(chip.dataset.query || chip.textContent);
    });
  });

  // Scroll reveal observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
});
