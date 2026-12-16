(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  let currentLang = "en";
  let activeSector = "all";

  const UI_STRINGS = {
    en: {
      navDemos: "AI Demos",
      navProjects: "115+ Projects",
      navExperience: "Track Record",
      navExpertise: "Expertise",
      navContact: "Contact",
      downloadResume: "Resume PDF",
      ctaCatalog: "Explore 115+ Project Portfolio",
      ctaDemos: "Watch AI Demos",
      ctaResume: "Resume (PDF)",
      demosEyebrow: "PRODUCTION AI & ENGINEERING WORKFLOWS",
      demosTitle: "Executive Video & Case Studies",
      demosDesc:
        "Featured 60-second executive video walkthrough paired with key engineering and automation case studies showing measurable impact and system architecture.",
      caseStudyBadge: "EXECUTIVE CASE STUDY",
      catalogEyebrow: "COMPLETE PORTFOLIO ACROSS 5 COUNTRIES",
      catalogTitle: "Landmark Project Catalogue (115+ Delivered)",
      catalogDesc:
        "Filter by engineering sector to inspect landmark projects across Data Centers, Nuclear & Power Plants, Mega-Factories, Gas Pipelines, High-Rise Commercial, and Residential Precast.",
      expEyebrow: "25+ YEARS LEADERSHIP & DELIVERY",
      expTitle: "Executive Career Track Record",
      expDesc:
        "Complete career timeline across property developers, mission-critical data centers, international engineering consultancies, and industrial demolition contracting.",
      skillsEyebrow: "CAPABILITIES & TECHNICAL STACK",
      skillsTitle: "Core Competencies & Tools",
      toolsHeading: "Engineering, BIM & AI Platforms",
      credEyebrow: "LICENSURE & ACADEMIC BACKGROUND",
      credTitle: "Credentials & Education",
      contactEyebrow: "DIRECT EXECUTIVE CONTACT",
      labelLocation: "Location:",
      labelPhone: "Phone:",
      labelLine: "LINE ID:",
      copyEmail: "Copy Email:",
      downloadFullResume: "Download Full Resume (PDF)",
      footerNote: "Executive Engineering & AI Automation Showcase • Ready for Cloudflare R2 / Stream",
      archToggleOpen: "View System Architecture & Workflow (4 Steps)",
      archToggleClose: "Hide System Architecture & Workflow",
      speedLabel: "Playback Speed:",
      r2Badge: "Cloudflare R2 Stream",
      streamBadge: "Cloudflare Stream",
      copiedToast: "Email copied to clipboard: ",
      portraitMeta: "Sor Yor 7886 • 25+ Years • 115+ Projects",
      specialHeading: "Selected Advisory & Special Projects (Construction Supervision)",
    },
    th: {
      navDemos: "ผลงานวิดีโอ AI",
      navProjects: "ผลงาน 115+ โครงการ",
      navExperience: "ประวัติการทำงาน",
      navExpertise: "ความเชี่ยวชาญ",
      navContact: "ติดต่อ",
      downloadResume: "เรซูเม่ PDF",
      ctaCatalog: "ดูคลังผลงาน 115+ โครงการ",
      ctaDemos: "ดูวิดีโอเดโม AI",
      ctaResume: "เรซูเม่ (PDF)",
      demosEyebrow: "ระบบ AI และเวิร์กโฟลว์วิศวกรรมที่ใช้งานจริง",
      demosTitle: "วิดีโอพอร์ตโฟลิโอและกรณีศึกษาสำคัญ",
      demosDesc:
        "วิดีโอแนะนำผลงาน 60 วินาที พร้อมสรุปกรณีศึกษาด้านวิศวกรรมและระบบอัตโนมัติ (System Architecture) ที่วัดผลได้จริง",
      caseStudyBadge: "กรณีศึกษาผลงาน",
      catalogEyebrow: "ผลงานครอบคลุม 5 ประเทศทั่วโลก",
      catalogTitle: "คลังโครงการสำคัญทั้งหมด (115+ โครงการ)",
      catalogDesc:
        "กดกรองตามประเภทงานเพื่อดูผลงานจริงครบทุกหมวด ทั้ง Data Center, โรงไฟฟ้านิวเคลียร์, โรงงานข้ามชาติ, ท่อส่งก๊าซ ปตท., อาคารสูง และบ้าน Precast",
      expEyebrow: "ประสบการณ์บริหารและส่งมอบโครงการกว่า 25 ปี",
      expTitle: "ประวัติการทำงานระดับบริหาร (ครบทุกบทบาท)",
      expDesc:
        "ประสบการณ์ครบทั้งฝั่งผู้พัฒนาอสังหาริมทรัพย์ ศูนย์ข้อมูล Data Center บริษัทที่ปรึกษาวิศวกรรมระดับสากล และผู้รับเหมาโครงการอุตสาหกรรม",
      skillsEyebrow: "สมรรถนะหลักและเครื่องมือที่เชี่ยวชาญ",
      skillsTitle: "ความเชี่ยวชาญหลักและเทคโนโลยี",
      toolsHeading: "ซอฟต์แวร์วิศวกรรม, BIM และ AI Platforms",
      credEyebrow: "ใบอนุญาตประกอบวิชาชีพและการศึกษา",
      credTitle: "คุณวุฒิและใบอนุญาต",
      contactEyebrow: "ช่องทางติดต่อโดยตรง",
      labelLocation: "ที่ตั้ง:",
      labelPhone: "โทร:",
      labelLine: "LINE ID:",
      copyEmail: "คัดลอกอีเมล:",
      downloadFullResume: "ดาวน์โหลดเรซูเม่ (PDF)",
      footerNote: "พอร์ตโฟลิโองานวิศวกรรมและ AI Automation • พร้อมเชื่อมต่อ Cloudflare R2 / Stream",
      archToggleOpen: "ดูสถาปัตยกรรมและขั้นตอนการทำงานของระบบ (4 ขั้นตอน)",
      archToggleClose: "ซ่อนสถาปัตยกรรมระบบ",
      speedLabel: "ความเร็วเล่นซ้ำ:",
      r2Badge: "Cloudflare R2",
      streamBadge: "Cloudflare Stream",
      copiedToast: "คัดลอกอีเมลแล้ว: ",
      portraitMeta: "สย. 7886 • ประสบการณ์ 25+ ปี • 115+ โครงการ",
      specialHeading: "โครงการที่ปรึกษาและคุมงานก่อสร้างพิเศษ (แยกจากงานประจำ)",
    },
  };

  function t(obj) {
    if (typeof obj === "string") return obj;
    return (obj && (obj[currentLang] || obj.en)) || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStaticStrings() {
    const dict = UI_STRINGS[currentLang];
    document.documentElement.lang = currentLang === "th" ? "th" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.getElementById("brand-monogram").textContent = cfg.profile.monogram;
    document.getElementById("brand-name").textContent = t(cfg.profile.name);
    document.getElementById("hero-license").textContent = t(cfg.profile.licenseBadge);
    document.getElementById("hero-headline").textContent = t(cfg.hero.headline);
    document.getElementById("hero-subheadline").textContent = t(cfg.hero.subheadline);

    const portraitImg = document.getElementById("hero-portrait");
    if (portraitImg && cfg.profile.portraitUrl) {
      portraitImg.src = cfg.profile.portraitUrl;
    }
    document.getElementById("portrait-name").textContent = t(cfg.profile.name) + ", M.Eng.";
    document.getElementById("portrait-meta").textContent = dict.portraitMeta;

    document.getElementById("contact-name").textContent = t(cfg.profile.name);
    document.getElementById("contact-role").textContent = t(cfg.profile.title);
    document.getElementById("contact-location").textContent = t(cfg.profile.location);
    document.getElementById("contact-phone").textContent = cfg.profile.phone;
    document.getElementById("contact-phone").href = "tel:" + cfg.profile.phone.replace(/[^0-9+]/g, "");
    document.getElementById("contact-line").textContent = cfg.profile.lineId;
    document.getElementById("contact-email-text").textContent = cfg.profile.email;

    [
      "header-resume-btn",
      "hero-resume-btn",
      "contact-resume-btn",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = cfg.profile.resumePdfUrl;
    });
  }

  function renderKpis() {
    const grid = document.getElementById("kpi-grid");
    grid.innerHTML = cfg.hero.kpis
      .map(
        (kpi) => `
        <div class="kpi-card">
          <div class="kpi-value">${escapeHtml(kpi.value)}</div>
          <div class="kpi-label">${escapeHtml(t(kpi.label))}</div>
        </div>`
      )
      .join("");
  }

  function renderMediaPane(project) {
    const dict = UI_STRINGS[currentLang];

    if (project.videoType === "r2" && project.videoUrl) {
      const trackHtml = project.captionsUrl
        ? `<track kind="captions" src="${escapeHtml(project.captionsUrl)}" srclang="${currentLang}" default />`
        : "";
      const posterAttr = project.posterUrl ? `poster="${escapeHtml(project.posterUrl)}"` : "";
      const videoSourceBadge = project.videoUrl.startsWith("https://")
        ? dict.r2Badge
        : currentLang === "th"
        ? "วิดีโอ HD"
        : "HD Video";
      return `
        <div class="media-pane">
          <div class="video-frame">
            <video id="vid-${escapeHtml(project.id)}" controls playsinline preload="metadata" ${posterAttr}>
              <source src="${escapeHtml(project.videoUrl)}" type="video/mp4" />
              ${trackHtml}
            </video>
          </div>
          <div class="speed-controls">
            <span>${escapeHtml(videoSourceBadge)} • ${escapeHtml(project.durationLabel)}</span>
            <div class="speed-buttons" data-video-id="vid-${escapeHtml(project.id)}">
              <span style="align-self:center;">${escapeHtml(dict.speedLabel)}</span>
              <button type="button" class="speed-btn active" data-rate="1">1x</button>
              <button type="button" class="speed-btn" data-rate="1.25">1.25x</button>
              <button type="button" class="speed-btn" data-rate="1.5">1.5x</button>
              <button type="button" class="speed-btn" data-rate="2">2x</button>
            </div>
          </div>
        </div>`;
    }

    if (project.videoType === "stream" && project.streamIframeUrl) {
      return `
        <div class="media-pane">
          <div class="video-frame">
            <iframe
              src="${escapeHtml(project.streamIframeUrl)}"
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowfullscreen
              title="${escapeHtml(t(project.title))}"
            ></iframe>
          </div>
          <div class="speed-controls">
            <span>${escapeHtml(dict.streamBadge)} • ${escapeHtml(project.durationLabel)}</span>
          </div>
        </div>`;
    }

    const storyboard = (project.storyboard && (project.storyboard[currentLang] || project.storyboard.en)) || [];
    return `
      <div class="media-pane">
        <div class="video-frame">
          <div class="video-placeholder">
            <div class="placeholder-top">
              <span class="placeholder-tag">${escapeHtml(dict.placeholderTag)}</span>
              <span class="placeholder-duration">${escapeHtml(project.durationLabel)}</span>
            </div>
            <ul class="storyboard-list">
              ${storyboard.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
            <div class="placeholder-footer">
              ${escapeHtml(dict.placeholderNotePrefix)}id: "${escapeHtml(project.id)}")
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderProjects() {
    const dict = UI_STRINGS[currentLang];
    const videoContainer = document.getElementById("projects-container");
    const caseContainer = document.getElementById("case-studies-container");

    const buildCardDetails = (project, isCaseStudy) => {
      const metricsHtml = project.metrics
        .map((m) => `<span class="metric-chip">${escapeHtml(t(m))}</span>`)
        .join("");
      const toolsHtml = project.tools
        .map((tool) => `<span class="tool-tag">${escapeHtml(tool)}</span>`)
        .join("");
      const archHtml = project.architecture
        .map(
          (step) => `
          <div class="arch-step">
            <span class="arch-num">${escapeHtml(step.step)}</span>
            <div>
              <strong>${escapeHtml(t(step.name))}</strong>
              <p>${escapeHtml(t(step.detail))}</p>
            </div>
          </div>`
        )
        .join("");

      const badgeHtml = isCaseStudy
        ? `<span class="case-study-badge">${escapeHtml(dict.caseStudyBadge)}</span>`
        : "";

      return `
        <div class="project-body">
          <div>
            ${badgeHtml}
            <div class="project-meta">
              <span>${escapeHtml(project.company)}</span>
              <span class="dot">•</span>
              <span>${escapeHtml(project.period)}</span>
            </div>
            <h3>${escapeHtml(t(project.title))}</h3>
            <p class="project-summary">${escapeHtml(t(project.summary))}</p>
            <div class="metric-chips">${metricsHtml}</div>
            <div class="tool-tags">${toolsHtml}</div>
          </div>

          <div>
            <button type="button" class="arch-toggle" aria-expanded="false" data-target="arch-${escapeHtml(project.id)}">
              <span>${escapeHtml(dict.archToggleOpen)}</span>
              <span aria-hidden="true">+</span>
            </button>
            <div class="arch-panel" id="arch-${escapeHtml(project.id)}" hidden>
              ${archHtml}
            </div>
          </div>
        </div>`;
    };

    const videoProjects = cfg.projects.filter(
      (p) => (p.videoType === "r2" && p.videoUrl) || (p.videoType === "stream" && p.streamIframeUrl)
    );
    const caseProjects = cfg.projects.filter((p) => !videoProjects.includes(p));

    videoContainer.innerHTML = videoProjects
      .map(
        (project) => `
        <article class="project-card">
          ${renderMediaPane(project)}
          ${buildCardDetails(project, false)}
        </article>`
      )
      .join("");

    if (caseContainer) {
      caseContainer.innerHTML = caseProjects
        .map(
          (project) => `
          <article class="case-study-card">
            ${buildCardDetails(project, true)}
          </article>`
        )
        .join("");
    }

    document.querySelectorAll("#demos .speed-buttons").forEach((group) => {
      const videoId = group.getAttribute("data-video-id");
      const videoEl = document.getElementById(videoId);
      if (!videoEl) return;
      group.querySelectorAll(".speed-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const rate = parseFloat(btn.getAttribute("data-rate") || "1");
          videoEl.playbackRate = rate;
          group.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
    });

    document.querySelectorAll("#demos .arch-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("data-target");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        btn.firstElementChild.textContent = isOpen ? dict.archToggleOpen : dict.archToggleClose;
        btn.lastElementChild.textContent = isOpen ? "+" : "−";
      });
    });
  }

  function renderProjectCatalog() {
    const items = cfg.projectCatalog || [];
    const labels = cfg.sectorLabels || {};
    const filtersEl = document.getElementById("sector-filters");
    const gridEl = document.getElementById("catalog-container");
    if (!filtersEl || !gridEl) return;

    const counts = { all: items.length };
    items.forEach((item) => {
      counts[item.sector] = (counts[item.sector] || 0) + 1;
    });

    const keys = Object.keys(labels);
    filtersEl.innerHTML = keys
      .map((key) => {
        const activeClass = key === activeSector ? " active" : "";
        return `
          <button type="button" class="filter-pill${activeClass}" data-sector="${escapeHtml(key)}">
            <span>${escapeHtml(t(labels[key]))}</span>
            <span class="filter-count">${counts[key] || 0}</span>
          </button>`;
      })
      .join("");

    filtersEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSector = btn.getAttribute("data-sector") || "all";
        renderProjectCatalog();
      });
    });

    const filtered = activeSector === "all" ? items : items.filter((it) => it.sector === activeSector);
    gridEl.innerHTML = filtered
      .map((item) => {
        const sectorLabel = labels[item.sector] ? t(labels[item.sector]) : item.sector;
        return `
          <article class="catalog-card">
            <div>
              <div class="catalog-top">
                <span class="catalog-sector">${escapeHtml(sectorLabel)}</span>
                <span class="catalog-period">${escapeHtml(item.period)}</span>
              </div>
              <h3>${escapeHtml(item.name)}</h3>
              <p class="catalog-scope">${escapeHtml(t(item.scope))}</p>
            </div>
            <div class="catalog-foot">
              <span>${escapeHtml(item.company)}</span>
              <span>${escapeHtml(item.country)}</span>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderExperience() {
    const dict = UI_STRINGS[currentLang];
    const container = document.getElementById("experience-container");
    container.innerHTML = cfg.experience
      .map((item) => {
        const bullets = (item.highlights[currentLang] || item.highlights.en || [])
          .map((line) => `<li>${escapeHtml(line)}</li>`)
          .join("");
        return `
          <article class="timeline-item">
            <div class="timeline-head">
              <h3>${escapeHtml(t(item.role))} — ${escapeHtml(item.company)} (${escapeHtml(item.location)})</h3>
              <span class="timeline-period">${escapeHtml(item.period)}</span>
            </div>
            <p class="timeline-context">${escapeHtml(t(item.context))}</p>
            <ul class="timeline-list">${bullets}</ul>
          </article>`;
      })
      .join("");

    const specialEl = document.getElementById("special-projects-container");
    const specials = cfg.specialProjects || [];
    if (specialEl && specials.length) {
      specialEl.innerHTML = `
        <h3 class="special-projects-title">${escapeHtml(dict.specialHeading)}</h3>
        ${specials
          .map((item) => {
            const bullets = (item.highlights[currentLang] || item.highlights.en || [])
              .map((line) => `<li>${escapeHtml(line)}</li>`)
              .join("");
            return `
              <article class="timeline-item special-item">
                <div class="timeline-head">
                  <h3>${escapeHtml(t(item.role))} — ${escapeHtml(item.company)} (${escapeHtml(item.location)})</h3>
                  <span class="timeline-period">${escapeHtml(item.period)}</span>
                </div>
                <p class="timeline-context">${escapeHtml(t(item.context))}</p>
                <ul class="timeline-list">${bullets}</ul>
              </article>`;
          })
          .join("")}`;
    }
  }

  function renderCompetenciesAndTools() {
    document.getElementById("competencies-container").innerHTML = cfg.competencies
      .map(
        (comp) => `
        <div class="comp-card">
          <h3>${escapeHtml(t(comp.title))}</h3>
          <p>${escapeHtml(t(comp.items))}</p>
        </div>`
      )
      .join("");

    document.getElementById("tools-container").innerHTML = cfg.tools
      .map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`)
      .join("");
  }

  function renderCredentials() {
    document.getElementById("credentials-container").innerHTML = cfg.credentials
      .map(
        (cred) => `
        <div class="cred-card">
          <span class="cred-badge">${escapeHtml(cred.badge)}</span>
          <h3>${escapeHtml(t(cred.title))}</h3>
          <p>${escapeHtml(t(cred.org))}</p>
        </div>`
      )
      .join("");
  }

  function renderAll() {
    renderStaticStrings();
    renderKpis();
    renderProjects();
    renderProjectCatalog();
    renderExperience();
    renderCompetenciesAndTools();
    renderCredentials();
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const langToggle = document.getElementById("lang-toggle");
  langToggle.addEventListener("click", (e) => {
    const pill = e.target.closest(".lang-pill");
    const nextLang = pill ? pill.getAttribute("data-lang") : currentLang === "en" ? "th" : "en";
    if (!nextLang || nextLang === currentLang) return;
    currentLang = nextLang;
    langToggle.querySelectorAll(".lang-pill").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang") === currentLang);
    });
    renderAll();
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = cfg.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(UI_STRINGS[currentLang].copiedToast + email);
  });

  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  renderAll();
})();
