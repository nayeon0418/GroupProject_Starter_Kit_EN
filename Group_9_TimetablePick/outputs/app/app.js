// TimetablePick · Group 9 · prototype v0.1 (FICTIONAL EXAMPLE)
// Courses, reviews and tags are all fictional (data/courses.js).
// Logic: conflict check and scoring are in code; no AI at runtime.
// PROPOSED implementation — golden tasks (evidence/golden-tasks.md) not yet run.

// ── Helpers ─────────────────────────────────────────────────────────────────

/** Returns true if two course slots share a day+period. */
function conflicts(slotsA, slotsB) {
  for (const a of slotsA) {
    for (const b of slotsB) {
      if (a.day === b.day && a.period === b.period) return true;
    }
  }
  return false;
}

/** Returns true if any slot of course falls on a free day. */
function usesFreeDays(course, freeDays) {
  return course.slots.some(s => freeDays.includes(s.day));
}

/** Score a course against the selected preferences (0 to number of selected preferences). */
function scoreCourse(course, prefs) {
  let score = 0;
  for (const p of prefs) {
    if (course.tags[p]) score++;
  }
  return score;
}

/** Check if a set of courses has any internal slot conflict. */
function isConflictFree(selected) {
  for (let i = 0; i < selected.length; i++) {
    for (let j = i + 1; j < selected.length; j++) {
      if (conflicts(selected[i].slots, selected[j].slots)) return false;
    }
  }
  return true;
}

/** Total credits of a list of courses. */
function totalCredits(list) {
  return list.reduce((s, c) => s + c.credits, 0);
}

/** Course code without section ("BUSS205-02" → "BUSS205"). */
function codeOf(c) {
  return (c.code || c.id).toUpperCase();
}

/** Escape text before putting it into HTML. */
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

const PREF_LABELS = {
  "low-homework": "Light homework",
  "no-team-project": "No team projects",
  "generous-grading": "Generous grading",
  "ai-allowed": "AI-friendly",
  "english-taught": "English-taught",
  "no-midterm": "No midterm",
  "absolute-grading": "Absolute grading"
};
const DAY_NAMES = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday" };

// ── Main recommendation logic ────────────────────────────────────────────────

function recommend() {
  const freeDays = [...document.querySelectorAll('input[name="freeDay"]:checked')].map(el => el.value);
  normalizeCredits(document.activeElement);   // clamp typed credit values before reading them
  const creditMin = parseInt(document.getElementById("creditMin").value);
  const creditMax = parseInt(document.getElementById("creditMax").value);
  commitMustInput();                          // turn any text still in the box into chips
  const mustTakeRaw = document.getElementById("mustTake").value.trim();
  const mustTakeIds = mustTakeRaw ? mustTakeRaw.split(",").map(s => s.trim().toUpperCase()).filter(Boolean) : [];
  const prefs = [...document.querySelectorAll('input[name="pref"]:checked')].map(el => el.value);
  const out = document.getElementById("results");
  out.innerHTML = "";

  // AC-04: at least one constraint required
  if (freeDays.length === 0 && mustTakeIds.length === 0 && prefs.length === 0 && creditMin === 9 && creditMax === 18) {
    out.innerHTML = '<p class="msg">Please fill in at least one constraint or preference before recommending.</p>';
    return;
  }

  // Validate must-take entries: a full section ID ("ECON107-01") or a course code ("ECON107")
  const sectionsFor = token => window.COURSES.filter(c => c.id.toUpperCase() === token || codeOf(c) === token);
  const badIds = mustTakeIds.filter(token => sectionsFor(token).length === 0);
  if (badIds.length > 0) {
    out.innerHTML = `<p class="msg">Course ID not found: ${badIds.join(", ")}. Check data/courses.js for available IDs.</p>`;
    return;
  }

  // Filter out courses that use a free day — AC-01
  const eligible = window.COURSES.filter(c => !usesFreeDays(c, freeDays));

  // Candidate sections per must-take entry, after the free-day filter, best preference score first
  const mustOptions = mustTakeIds.map(token =>
    sectionsFor(token)
      .filter(c => eligible.includes(c))
      .map(c => ({ ...c, score: scoreCourse(c, prefs) }))
      .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
  );
  if (mustOptions.some(opts => opts.length === 0)) {
    // Every section of some must-take course falls on a free day
    out.innerHTML = '<p class="msg">One or more must-take courses fall on a free day you selected. Try removing a free day or a must-take course.</p>';
    return;
  }

  // Pick one section per must-take entry so that the must-takes don't conflict with each other
  function pickSections(i, chosen) {
    if (i === mustOptions.length) return chosen;
    for (const opt of mustOptions[i]) {
      if (chosen.some(c => codeOf(c) === codeOf(opt))) return pickSections(i + 1, chosen); // same course entered twice
      const next = [...chosen, opt];
      if (!isConflictFree(next)) continue;
      const done = pickSections(i + 1, next);
      if (done) return done;
    }
    return null;
  }
  const mustScore = pickSections(0, []);
  if (!mustScore) {
    out.innerHTML = '<p class="msg">Your must-take courses overlap in time with each other. Try removing one of them.</p>';
    return;
  }
  const mustCodes = new Set(mustScore.map(codeOf));

  // Build candidate pool: all eligible courses scored (other sections of must-take courses excluded)
  const pool = eligible
    .filter(c => !mustCodes.has(codeOf(c)))   // must-takes are already included
    .map(c => ({ ...c, score: scoreCourse(c, prefs) }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  // Greedy timetable builder: build up to 3 distinct timetables
  const timetables = [];
  const usedCombos = new Set();

  for (const startCourse of pool) {
    if (timetables.length >= 3) break;
    const selected = [...mustScore, startCourse];
    if (!isConflictFree(selected)) continue;

    // Extend greedily by preference score
    for (const candidate of pool) {
      if (selected.some(s => codeOf(s) === codeOf(candidate))) continue;   // one section per course
      const tentative = [...selected, candidate];
      if (!isConflictFree(tentative) || totalCredits(tentative) > creditMax) continue;
      selected.push(candidate);
    }

    const credits = totalCredits(selected);
    if (credits < creditMin) continue;

    const key = selected.map(c => c.id).sort().join("|");
    if (usedCombos.has(key)) continue;
    usedCombos.add(key);
    timetables.push(selected);
  }

  // AC-03: no conflict-free result
  if (timetables.length === 0) {
    out.innerHTML = '<p class="msg">No conflict-free timetable found. Try widening your constraints.</p>';
    return;
  }

  // Render results
  // 1) Active-condition chips above the results
  const filterChips = [
    ...freeDays.map(d => `No ${DAY_NAMES[d]} classes`),
    `${creditMin} – ${creditMax} Credits`,
    ...mustScore.map(c => `Must: ${codeOf(c)}`),
    ...prefs.map(p => PREF_LABELS[p] || p)
  ];
  out.innerHTML =
    `<div class="active-filters" aria-label="Active conditions">${filterChips.map(t => `<span class="filter-chip">${esc(t)}</span>`).join("")}</div>` +
    `<div class="tt-results"></div>`;
  const resultsGrid = out.querySelector(".tt-results");

  // 2) Timetables, two per row, each followed by its reason cards
  timetables.forEach((courses, idx) => {
    const block = document.createElement("div");
    block.className = "timetable-block";
    const totalCr = totalCredits(courses);
    block.innerHTML =
      `<div class="block-head"><h3>Option ${idx + 1}</h3><span class="credit-badge">${totalCr} credits</span></div>` +
      `<div class="legend"><span class="lg must"></span>Must-take <span class="lg general"></span>Other courses</div>`;

    const scroll = document.createElement("div");
    scroll.className = "tt-scroll";
    scroll.appendChild(buildGrid(courses, mustCodes));
    block.appendChild(scroll);

    const cardsTitle = document.createElement("h4");
    cardsTitle.className = "cards-title";
    cardsTitle.textContent = "Why these courses";
    block.appendChild(cardsTitle);

    // Reason cards
    for (const course of courses) {
      const isMust = mustCodes.has(codeOf(course));
      const matched = prefs.filter(p => course.tags[p]);
      const sat = course.tags["grading-satisfaction"];
      const card = document.createElement("div");
      card.className = "card" + (isMust ? " must" : "") + (course.score === prefs.length && prefs.length > 0 ? " top-match" : "");
      card.innerHTML =
        `<div class="card-head">` +
          `<div><div class="ctitle">${esc(course.name)}</div>` +
          `<div class="cmeta">${esc(course.id)} · ${esc(course.professor)} · ${course.credits} credits · ${course.slots.map(s => s.day + " P" + s.period).join(", ")}</div></div>` +
          (isMust ? `<span class="must-badge">Must-take</span>` : "") +
        `</div>` +
        (matched.length
          ? `<div class="pref-chips">${matched.map(p => `<span class="pref-chip">✓ ${esc(PREF_LABELS[p] || p)}</span>`).join("")}</div>`
          : "") +
        `<div class="cscore">Preference match: ${course.score} / ${prefs.length || "—"}</div>` +
        (course.review
          ? `<div class="cworkload">📚 Workload: ${["", "Light", "Moderate", "Heavy"][course.review.workload]} (from ${course.review.count} reviews) · Assignments ${course.grading.assignment}% of grade (syllabus)</div>` +
            `<div class="creason">${esc(course.review.summary)}</div>`
          : "") +
        (course.reviewSnippet ? `<blockquote class="creview">“${esc(course.reviewSnippet)}”</blockquote>` : "") +
        (sat
          ? `<div class="cgrading">Grading satisfaction <span class="stars" aria-label="${sat} of 3">${"★".repeat(sat)}${"☆".repeat(3 - sat)}</span> <span class="muted">(fictional KLUE-style)</span></div>`
          : "") +
        `<div class="ctag">🏷 Source: ${esc(course.tagSource)}</div>`;
      block.appendChild(card);
    }
    resultsGrid.appendChild(block);
  });
}

// ── Grid renderer ────────────────────────────────────────────────────────────

function buildGrid(courses, mustCodes = new Set()) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const periods = [1, 2, 3, 4, 5, 6];
  const lookup = {};
  for (const c of courses) {
    for (const s of c.slots) {
      lookup[s.day + s.period] = c;
    }
  }
  const table = document.createElement("table");
  table.className = "tt-grid";
  const header = document.createElement("tr");
  header.innerHTML = "<th></th>" + days.map(d => `<th>${d}</th>`).join("");
  table.appendChild(header);
  for (const p of periods) {
    const row = document.createElement("tr");
    row.innerHTML = `<td class="period-label">P${p}</td>` + days.map(d => {
      const c = lookup[d + p];
      if (!c) return `<td class="slot"></td>`;
      const kind = mustCodes.has(codeOf(c)) ? "must" : "general";
      return `<td class="slot filled ${kind}" title="${esc(c.id + " · " + c.name + " · " + c.professor)}">` +
        `<span class="cell-name">${esc(c.name)}</span>` +
        `<span class="cell-prof">${esc(c.professor.replace(" (fictional)", ""))}</span></td>`;
    }).join("");
    table.appendChild(row);
  }
  return table;
}

// ── Credit steppers (type a number or use ▲/▼) ──────────────────────────────

const CREDIT_LIMIT_MIN = 1;
const CREDIT_LIMIT_MAX = 21;
const creditMinEl = document.getElementById("creditMin");
const creditMaxEl = document.getElementById("creditMax");

function clampCredit(v, fallback) {
  const n = parseInt(v, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(CREDIT_LIMIT_MIN, Math.min(CREDIT_LIMIT_MAX, n));
}

function updateCreditLabel() {
  const lo = parseInt(creditMinEl.value, 10);
  const hi = parseInt(creditMaxEl.value, 10);
  document.getElementById("creditLabel").textContent =
    Number.isNaN(lo) || Number.isNaN(hi) ? "–" : `${lo} – ${hi}`;
}

/** Clamp both values to 1–21 and keep min ≤ max. `changed` is the field the user edited. */
function normalizeCredits(changed) {
  let lo = clampCredit(creditMinEl.value, 9);
  let hi = clampCredit(creditMaxEl.value, 18);
  if (lo > hi) {
    if (changed === creditMinEl) hi = lo; else lo = hi;
  }
  creditMinEl.value = lo;
  creditMaxEl.value = hi;
  updateCreditLabel();
}

for (const el of [creditMinEl, creditMaxEl]) {
  el.addEventListener("input", updateCreditLabel);        // live label while typing
  el.addEventListener("change", () => normalizeCredits(el)); // fix on blur / Enter
}

document.querySelectorAll(".step-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.target);
    const step = parseInt(btn.dataset.step, 10);
    el.value = clampCredit(el.value, el === creditMinEl ? 9 : 18) + step;
    normalizeCredits(el);
  });
});

// ── Must-take chips (type a code, press Enter → crimson chip with ✕) ─────────

const mustInputEl = document.getElementById("mustTakeInput");
const mustHiddenEl = document.getElementById("mustTake");
const mustChipsEl = document.getElementById("mustChips");
const mustMsgEl = document.getElementById("mustMsg");
const mustList = [];

function renderMustChips() {
  mustChipsEl.innerHTML = mustList.map((t, i) =>
    `<span class="must-chip">${esc(t)}<button type="button" data-i="${i}" aria-label="Remove ${esc(t)}">✕</button></span>`
  ).join("");
  mustHiddenEl.value = mustList.join(",");   // recommend() reads this
}

function addMustTokens(text) {
  const tokens = text.split(/[,\s]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
  const notFound = [];
  for (const t of tokens) {
    const exists = window.COURSES.some(c => c.id.toUpperCase() === t || codeOf(c) === t);
    if (!exists) { notFound.push(t); continue; }
    if (!mustList.includes(t)) mustList.push(t);
  }
  mustMsgEl.textContent = notFound.length ? `Course not found: ${notFound.join(", ")}` : "";
  renderMustChips();
}

function commitMustInput() {
  if (mustInputEl.value.trim()) {
    addMustTokens(mustInputEl.value);
    mustInputEl.value = "";
  }
}

mustInputEl.addEventListener("keydown", e => {
  if (e.isComposing) return;
  if (e.key === "Enter" || e.key === ",") {
    e.preventDefault();
    commitMustInput();
  } else if (e.key === "Backspace" && !mustInputEl.value && mustList.length) {
    mustList.pop();
    renderMustChips();
  }
});
mustInputEl.addEventListener("blur", commitMustInput);
mustChipsEl.addEventListener("click", e => {
  const btn = e.target.closest("button[data-i]");
  if (!btn) return;
  mustList.splice(Number(btn.dataset.i), 1);
  renderMustChips();
  mustInputEl.focus();
});
document.querySelector(".must-box").addEventListener("click", e => {
  if (e.target === e.currentTarget || e.target === mustChipsEl) mustInputEl.focus();
});

document.getElementById("recommend").addEventListener("click", recommend);
