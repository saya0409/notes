/* =============================================================
   DATA
   File names in href must match your actual PDF files EXACTLY.
   Folder structure:
     notes/
       sem1/  engg-maths-1.pdf, engg-physics.pdf, comm-skills.pdf, coi.pdf, ece.pdf
       sem2/  engg-maths-2.pdf, engg-chem.pdf, eme.pdf, eee.pdf, env-science.pdf
       sem3/  oops.pdf, ds.pdf, ddco.pdf, discrete.pdf, java.pdf, data-sci.pdf
       sem4/  dbms.pdf, daa.pdf, pssp.pdf, uhv.pdf, adv-java.pdf, data-sci-2.pdf
   ============================================================= */

const SEMESTERS = [
  {
    id: "sem1",
    label: "Semester 1",
    tag: "First Year · Part I",
    subjects: [
      { id: "em1",  label: "Engg Maths 1",   icon: "∑",  ready: false, href: "notes/sem1/engg-maths-1.pdf" },
      { id: "ep",   label: "Engg Physics",    icon: "⚛",  ready: false, href: "notes/sem1/engg-physics.pdf" },
      { id: "comm", label: "Comm Skills",     icon: "✍",  ready: false, href: "notes/sem1/comm-skills.pdf"  },
      { id: "coi",  label: "COI",             icon: "⚖",  ready: false, href: "notes/sem1/coi.pdf"          },
      { id: "ece",  label: "ECE",             icon: "⚡", ready: false, href: "notes/sem1/ece.pdf"          },
    ]
  },
  {
    id: "sem2",
    label: "Semester 2",
    tag: "First Year · Part II",
    subjects: [
      { id: "em2",   label: "Engg Maths 2",   icon: "∑",  ready: true,  href: "notes/sem2/engg-maths-2.pdf" },
      { id: "echem", label: "Engg Chemistry",  icon: "⚗",  ready: false, href: "notes/sem2/engg-chem.pdf"    },
      { id: "eme",   label: "EME",             icon: "⚙",  ready: false, href: "notes/sem2/eme.pdf"          },
      { id: "eee",   label: "EEE",             icon: "🔋", ready: false, href: "notes/sem2/eee.pdf"          },
      { id: "env",   label: "Env Science",     icon: "🌿", ready: false, href: "notes/sem2/env-science.pdf"  },
    ]
  },
  {
    id: "sem3",
    label: "Semester 3",
    tag: "Second Year · Part I",
    subjects: [
      { id: "oops", label: "OOPs",                icon: "{}", ready: false, href: "notes/sem3/oops.pdf"     },
      { id: "ds",   label: "Data Structures",      icon: "⛓",  ready: false, href: "notes/sem3/ds.pdf"       },
      { id: "ddco", label: "DDCO",                 icon: "◻",  ready: false, href: "notes/sem3/ddco.pdf"     },
      { id: "dm",   label: "Discrete Maths",       icon: "∩",  ready: true,  href: "notes/sem3/discrete.pdf" },
      { id: "pe1",  label: "PE 1 — Java Progg",    icon: "☕", ready: false, href: "notes/sem3/java.pdf"     },
      { id: "oe1",  label: "OE 1 — Data Science",  icon: "📊", ready: false, href: "notes/sem3/data-sci.pdf" },
    ]
  },
  {
    id: "sem4",
    label: "Semester 4",
    tag: "Second Year · Part II",
    subjects: [
      { id: "dbms", label: "DBMS",                     icon: "🗄", ready: false, href: "notes/sem4/dbms.pdf"       },
      { id: "daa",  label: "DAA",                       icon: "⏱", ready: false, href: "notes/sem4/daa.pdf"        },
      { id: "pssp", label: "Prob, Stats & Stochastic",  icon: "📈", ready: false, href: "notes/sem4/pssp.pdf"       },
      { id: "uhv",  label: "UHV",                       icon: "🧘", ready: false, href: "notes/sem4/uhv.pdf"        },
      { id: "pe2",  label: "PE 2 — Adv Java Progg",     icon: "☕", ready: false, href: "notes/sem4/adv-java.pdf"   },
      { id: "oe2",  label: "OE 2 — Data Science",       icon: "📊", ready: false, href: "notes/sem4/data-sci-2.pdf" },
    ]
  },
];

/* =============================================================
   PROTOCOL WARNING
   Detects if the site is opened via file:// (double-clicking
   index.html) which blocks PDFs from opening. Shows a banner.
   ============================================================= */
function checkProtocol() {
  if (window.location.protocol === "file:") {
    const banner = document.getElementById("protocol-banner");
    if (banner) banner.style.display = "flex";
  }
}

/* =============================================================
   STATE
   ============================================================= */
let openSems    = new Set();
let searchQuery = "";

/* =============================================================
   TOGGLE SEMESTER ACCORDION
   ============================================================= */
function toggleSem(semId) {
  if (openSems.has(semId)) {
    openSems.delete(semId);
  } else {
    openSems.add(semId);
  }
  render();
}

/* =============================================================
   TOAST — shows "Coming Soon" popup for unavailable PDFs
   ============================================================= */
function showToast(label) {
  // Remove any existing toast first
  const old = document.getElementById("toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.id = "toast";
  toast.innerHTML = `
    <span style="font-size:20px">🕐</span>
    <div>
      <strong>${label}</strong>
      <span>Notes coming soon — check back later!</span>
    </div>`;
  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => toast.classList.add("toast-show"), 10);
  // Animate out after 3 seconds
  setTimeout(() => {
    toast.classList.remove("toast-show");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* =============================================================
   RENDER
   ============================================================= */
function render() {
  const main = document.getElementById("view");
  let sems = SEMESTERS;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    sems = SEMESTERS.map(sem => ({
      ...sem,
      subjects: sem.subjects.filter(s => s.label.toLowerCase().includes(q))
    })).filter(sem => sem.subjects.length > 0);
  }

  if (!sems.length) {
    main.innerHTML = `<p class="empty-msg">No subjects match "<strong>${searchQuery}</strong>"</p>`;
    return;
  }

  main.innerHTML = sems.map(sem => {
    const isOpen = searchQuery ? true : openSems.has(sem.id);
    return `
      <div class="sem-card ${isOpen ? "is-open" : ""}">

        <button class="sem-header" onclick="toggleSem('${sem.id}')" aria-expanded="${isOpen}">
          <div class="sem-header-text">
            <span class="sem-tag">${sem.tag}</span>
            <span class="sem-name">${sem.label}</span>
          </div>
          <div class="sem-header-right">
            <span class="sem-count">${sem.subjects.length} subjects</span>
            <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </button>

        <div class="sem-body">
          <div class="subj-grid">
            ${sem.subjects.map((s, i) => {
              if (s.ready) {
                // ── Available PDF — normal clickable link ──
                return `
                  <a
                    class="subj-card"
                    href="${s.href}"
                    target="_blank"
                    rel="noopener"
                    style="animation-delay: ${i * 45}ms"
                    title="Open ${s.label} notes"
                  >
                    <span class="subj-icon">${s.icon}</span>
                    <span class="subj-name">${s.label}</span>
                    <span class="subj-open-label">Open PDF ↗</span>
                  </a>`;
              } else {
                // ── Not ready — show coming soon card ──
                return `
                  <div
                    class="subj-card subj-card--soon"
                    onclick="showToast('${s.label}')"
                    style="animation-delay: ${i * 45}ms"
                    title="${s.label} — Coming Soon"
                  >
                    <span class="subj-icon">${s.icon}</span>
                    <span class="subj-name">${s.label}</span>
                    <span class="subj-open-label soon-label">Coming Soon</span>
                  </div>`;
              }
            }).join("")}
          </div>
        </div>

      </div>`;
  }).join("");
}

/* =============================================================
   SEARCH
   ============================================================= */
document.getElementById("search").addEventListener("input", function () {
  searchQuery = this.value.trim();
  if (searchQuery) SEMESTERS.forEach(s => openSems.add(s.id));
  render();
});

/* =============================================================
   INIT
   ============================================================= */
render();
checkProtocol();
