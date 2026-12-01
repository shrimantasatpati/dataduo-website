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

  // Escape key closes open modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideArticleModal();
      hideProposalModal();
    }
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
