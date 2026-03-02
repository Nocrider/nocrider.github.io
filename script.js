const PROFILE = {
  email: "ankur.jokhani@icloud.com",
  phone: "+91-9108239787",
};

const IT_TIMELINE = [
  {
    when: "May 2025 – Sept 2025",
    title: "American Express | Technical Program Manager (Independent Consultant via Deel)",
    subtitle: "Cloud Platform & Product Delivery (AWS & Azure)",
    summary:
      "Led multi-cloud secure tenant onboarding, asset provisioning, and firewall automation. Improved cross-team execution velocity by ~30% in five months. Drove API-first, Terraform-based DevSecOps automation: 40–50% faster provisioning and 80–90% reduction in manual firewall/IAM operations.",
    tags: ["multi-cloud", "terraform", "devsecops", "security-automation", "governance"],
  },
  {
    when: "Jun 2024 – Apr 2025",
    title: "Tiger Analytics | Associate Program Director / Associate Director, Analytics Consulting",
    subtitle: "AI-driven pricing & analytics programs (U.S. + 16 global markets)",
    summary:
      "Orchestrated portfolio delivery across 52 annual pricing cycles. Improved on-time predictability by ~30–35% through disciplined planning and executive governance. Built a Jira-based operating model + capacity forecasting in 90 days: ~40% execution efficiency gains and ~35% reduction in rework across a $10M annual engagement.",
    tags: ["ai", "analytics", "portfolio", "capacity-planning", "jira", "governance"],
  },
  {
    when: "Oct 2021 – Jan 2024",
    title: "ArisGlobal | Technical Program Manager, Cloud & SaaS Platforms",
    subtitle: "Life sciences, regulated enterprise SaaS",
    summary:
      "Led single-tenant → multi-tenant transformation and onboarded 16 global pharma customers within 10 months, accelerating adoption ~40–45%. Directed delivery across 16+ cross-functional teams; sustained ~$8M ARR while delivering ~20–25% annual cost savings through cloud optimization and operational efficiency under strict SLA/security/compliance constraints.",
    tags: ["multi-tenant", "migration", "regulated", "cloud-optimization", "release-governance"],
  },
  {
    when: "Sep 2017 – Oct 2021",
    title: "IQVIA | Technical Program Manager, Platform Delivery & Quality Engineering",
    subtitle: "Healthcare platforms supporting 10,000+ hospitals",
    summary:
      "Delivered platform programs improving regulatory readiness and delivery predictability by ~30–35% while sustaining ~$15M ARR. Scaled delivery & QE organization from 16 → 65+ FTEs and institutionalized production-readiness controls, achieving zero production incidents for 2+ consecutive years and ~40% improvement in release confidence/throughput.",
    tags: ["healthcare", "scale", "quality-engineering", "reliability", "compliance"],
  },
  {
    when: "Mar 2010 – Jul 2017",
    title: "Publicis Sapient | Senior Associate / Project Manager, Technology Programs",
    subtitle: "Abu Dhabi, UAE",
    summary:
      "Delivered a $45M multi-year trading platform program spanning 16 integrated front/middle/back-office apps for a Tier-1 sovereign wealth fund. Improved operational readiness by ~30–35%, increased milestone predictability by ~25–30%, and reduced release-related escalations by ~30% across globally distributed teams. Introduced automation-led regression (PL/SQL, Selenium) cutting regression cycles ~40%.",
    tags: ["$45m-program", "release-governance", "automation", "high-availability", "stakeholders"],
  },
  {
    when: "Aug 2006 – Mar 2010",
    title: "Orange Business Services | Associate Software Engineer / Senior Consultant",
    subtitle: "Rennes, France",
    summary:
      "Led quality engineering and release readiness for large-scale telecom ordering/provisioning/billing platforms. Improved stability and release confidence by ~20–25%, increased coverage by ~16%, reduced manual QA effort by ~31%, and accelerated releases by ~25–30% through test automation and delivery improvements.",
    tags: ["telecom", "qe", "automation", "release-readiness"],
  },
];

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderITTimeline() {
  const el = document.getElementById("itTimeline");
  if (!el) return;

  el.innerHTML = "";

  IT_TIMELINE.forEach((x) => {
    const row = document.createElement("article");
    row.className = "entry";
    row.innerHTML = `
      <div class="entry__time">${escapeHtml(x.when)}</div>
      <div class="entry__body">
        <h4>${escapeHtml(x.title)}</h4>
        ${x.subtitle ? `<div class="muted">${escapeHtml(x.subtitle)}</div>` : ""}
        <p>${escapeHtml(x.summary)}</p>
        <div class="tags">
          ${(x.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;
    el.appendChild(row);
  });
}

(async function init() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Copy buttons
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const ok = await copy(PROFILE.email);
      copyEmailBtn.textContent = ok ? "Copied!" : "Copy failed";
      setTimeout(() => (copyEmailBtn.textContent = "Copy email"), 1200);
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      const ok = await copy(PROFILE.phone);
      copyPhoneBtn.textContent = ok ? "Copied!" : "Copy failed";
      setTimeout(() => (copyPhoneBtn.textContent = "Copy phone"), 1200);
    });
  }

  renderITTimeline();
})();
