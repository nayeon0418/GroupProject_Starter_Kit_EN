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
const CATEGORY_LABELS = {
  "Major Elective": "Major Elective",
  "Major Required": "Major Required",
  "General Education": "General Education",
  "Basic Academic Courses": "Basic Academic",
  "tag:english-taught": "English-taught"
};

/**
 * Course-mix keys are either a category ("Major Elective") or a tag ("tag:english-taught").
 * Tag keys are counted across categories: an English-taught course may be any category (ADR-006).
 */
function matchesMixKey(c, key) {
  return key.startsWith("tag:") ? Boolean(c.tags[key.slice(4)]) : c.category === key;
}

// ── Course mix (exact number of courses per category; blank = any) ─────────

const MIX_LIMIT_MAX = 8;

/** Clamp a course-mix field to 0–8; blank or invalid means "Any". */
function normalizeMixInput(el) {
  const n = parseInt(el.value.trim(), 10);
  el.value = Number.isNaN(n) ? "" : Math.max(0, Math.min(MIX_LIMIT_MAX, n));
}

/** { "Major Elective": 2, ... } — only categories the student set. */
function readMix() {
  const mix = {};
  document.querySelectorAll(".mix-input").forEach(el => {
    normalizeMixInput(el);
    if (el.value !== "") mix[el.dataset.category] = parseInt(el.value, 10);
  });
  return mix;
}

function countCategory(list, cat) {
  return list.filter(c => matchesMixKey(c, cat)).length;
}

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
  const mix = readMix();
  const out = document.getElementById("results");
  out.innerHTML = "";

  // AC-04: at least one constraint required
  if (freeDays.length === 0 && mustTakeIds.length === 0 && prefs.length === 0 && Object.keys(mix).length === 0 &&
      creditMin === 9 && creditMax === 18) {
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

  // Course mix: must-take courses count toward the numbers; they must not already exceed them
  const overMix = Object.entries(mix).filter(([cat, n]) => countCategory(mustScore, cat) > n);
  if (overMix.length > 0) {
    const names = overMix.map(([cat, n]) => `${CATEGORY_LABELS[cat] || cat} (set ${n}, must-take ${countCategory(mustScore, cat)})`);
    out.innerHTML = `<p class="msg">Your must-take courses already exceed the course mix you set: ${esc(names.join(", "))}. Raise the number or remove a must-take course.</p>`;
    return;
  }
  const fitsMix = list => Object.entries(mix).every(([cat, n]) => countCategory(list, cat) <= n);
  const meetsMix = list => Object.entries(mix).every(([cat, n]) => countCategory(list, cat) === n);

  // Course-mix checks that can be answered before searching — give the exact reason
  for (const [cat, n] of Object.entries(mix)) {
    const available = new Set(eligible.filter(c => matchesMixKey(c, cat)).map(codeOf)).size;
    if (available < n) {
      out.innerHTML = `<p class="msg">Only ${available} ${esc(CATEGORY_LABELS[cat] || cat)} course${available === 1 ? "" : "s"} fit your free days, but you set ${n}. Lower the number or remove a free day.</p>`;
      return;
    }
  }
  // categories only: tag keys (English-taught) overlap with categories and would double-count
  const minMixCredits = Object.entries(mix).filter(([k]) => !k.startsWith("tag:")).reduce((sum, [cat, n]) => {
    // smallest possible credits for n different courses of this type
    const perCourse = [...new Map(eligible.filter(c => matchesMixKey(c, cat)).map(c => [codeOf(c), c.credits])).values()].sort((a, b) => a - b);
    return sum + perCourse.slice(0, n).reduce((s, x) => s + x, 0);
  }, 0);
  if (minMixCredits > creditMax) {
    out.innerHTML = `<p class="msg">Your course mix needs at least ${minMixCredits} credits, but Max Credits is ${creditMax}. Lower a course count or raise Max Credits.</p>`;
    return;
  }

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
    if (!isConflictFree(selected) || !fitsMix(selected) || totalCredits(selected) > creditMax) continue;

    const tryAdd = candidate => {
      if (selected.some(s => codeOf(s) === codeOf(candidate))) return;    // one section per course
      const tentative = [...selected, candidate];
      if (!isConflictFree(tentative) || !fitsMix(tentative) || totalCredits(tentative) > creditMax) return;
      selected.push(candidate);
    };
    // Phase 1: fill the course-mix numbers first (best preference score first)
    for (const candidate of pool) {
      if (Object.keys(mix).some(k => matchesMixKey(candidate, k))) tryAdd(candidate);
    }
    // Phase 2: fill the remaining credits with any course (still never above a mix number)
    for (const candidate of pool) tryAdd(candidate);

    if (!meetsMix(selected)) continue;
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
    ...Object.entries(mix).map(([cat, n]) => `${CATEGORY_LABELS[cat] || cat} × ${n}`),
    ...mustScore.map(c => `Must: ${codeOf(c)}`),
    ...prefs.map(p => PREF_LABELS[p] || p)
  ];
  out.innerHTML =
    `<div class="active-filters reveal" aria-label="Active conditions">${filterChips.map((t, i) => `<span class="filter-chip reveal" style="--reveal-delay:${i * 50}ms">${esc(t)}</span>`).join("")}</div>` +
    `<div class="tt-results"></div>`;
  const resultsGrid = out.querySelector(".tt-results");

  // 2) Timetables, two per row, each followed by its reason cards
  timetables.forEach((courses, idx) => {
    const block = document.createElement("div");
    block.className = "timetable-block reveal";
    block.style.setProperty("--reveal-delay", `${150 + idx * 140}ms`);
    const totalCr = totalCredits(courses);
    block.innerHTML =
      `<div class="block-head"><h3>Option ${idx + 1}</h3><span class="credit-badge">${totalCr} credits</span></div>` +
      `<div class="legend"><span class="lg must"></span>Must-take <span class="lg general"></span>Other courses</div>`;
    countUp(block.querySelector(".credit-badge"), totalCr, 350 + idx * 140);

    const scroll = document.createElement("div");
    scroll.className = "tt-scroll";
    scroll.appendChild(buildGrid(courses, mustCodes, 350 + idx * 140));
    block.appendChild(scroll);

    const cardsTitle = document.createElement("h4");
    cardsTitle.className = "cards-title";
    cardsTitle.textContent = "Why these courses";
    block.appendChild(cardsTitle);

    // Reason cards
    courses.forEach((course, ci) => {
      const isMust = mustCodes.has(codeOf(course));
      const matched = prefs.filter(p => course.tags[p]);
      const sat = course.tags["grading-satisfaction"];
      const card = document.createElement("div");
      card.className = "card reveal" + (isMust ? " must" : "") + (course.score === prefs.length && prefs.length > 0 ? " top-match" : "");
      card.style.setProperty("--reveal-delay", `${900 + idx * 140 + ci * 60}ms`);
      card.innerHTML =
        `<div class="card-head">` +
          `<div><div class="ctitle">${esc(course.name)}</div>` +
          `<div class="cmeta">${esc(course.id)} · ${esc(CATEGORY_LABELS[course.category] || course.category)} · ${esc(course.language)} · ${esc(course.professor)} · ${course.credits} credits · ${course.slots.map(s => s.day + " P" + s.period).join(", ")}</div></div>` +
          (isMust ? `<span class="must-badge">Must-take</span>` : "") +
        `</div>` +
        (course.review
          ? `<div class="crating"><span class="rstars" aria-label="${course.review.rating.toFixed(1)} out of 5 stars">` +
              `<span class="rstars-bg">★★★★★</span><span class="rstars-fill" style="width:${Math.max(0, Math.min(100, course.review.rating / 5 * 100))}%">★★★★★</span></span>` +
              ` <strong>${course.review.rating.toFixed(1)}</strong> <span class="muted">/ 5 · KLUE rating · ${course.review.count} reviews (fictional)</span></div>`
          : "") +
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
    });
    resultsGrid.appendChild(block);
  });
  scrollToResults();
}

/** Bring the results (or a message) into view after Recommend is clicked. */
function scrollToResults() {
  const out = document.getElementById("results");
  out.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
}

// ── Grid renderer ────────────────────────────────────────────────────────────

function buildGrid(courses, mustCodes = new Set(), baseDelay = 0) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const periods = [1, 2, 3, 4, 5, 6];
  const lookup = {};
  for (const c of courses) {
    for (const s of c.slots) {
      lookup[s.day + s.period] = c;
    }
  }
  // Fill order for the drop-in animation: must-take courses first, then the rest
  const order = [...courses].sort((a, b) => mustCodes.has(codeOf(b)) - mustCodes.has(codeOf(a)));
  const delayOf = c => baseDelay + order.indexOf(c) * 90;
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
      return `<td class="slot filled ${kind}" style="--drop-delay:${delayOf(c)}ms" title="${esc(c.id + " · " + c.name + " · " + c.professor)}">` +
        `<span class="cell-name">${esc(c.name)}</span>` +
        `<span class="cell-prof">${esc(c.professor.replace(" (fictional)", ""))}</span></td>`;
    }).join("");
    table.appendChild(row);
  }
  return table;
}

// ── Motion helpers (all skipped when the OS "reduce motion" setting is on) ──

const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Number "rolls" up or down when changed with ▲/▼. */
function bumpNumber(el, step) {
  if (reduceMotion()) return;
  el.classList.remove("roll-up", "roll-down");
  void el.offsetWidth;                         // restart the animation
  el.classList.add(step > 0 ? "roll-up" : "roll-down");
}

/** Count a "NN credits" badge up from 0. */
function countUp(el, target, delay = 0) {
  if (reduceMotion()) { el.textContent = `${target} credits`; return; }
  const dur = 700;
  el.textContent = "0 credits";
  setTimeout(() => {
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)} credits`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, delay);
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

// Credit buttons only — course-mix buttons share .step-btn styling but have their own handler
document.querySelectorAll(".step-btn:not(.mix-btn)").forEach(btn => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.target);
    const step = parseInt(btn.dataset.step, 10);
    const before = el.value;
    el.value = clampCredit(el.value, el === creditMinEl ? 9 : 18) + step;
    normalizeCredits(el);
    if (el.value !== before) bumpNumber(el, step);
  });
});

// ── Course-mix steppers (▲ from Any → 1; ▼ from 0 → Any) ────────────────────

document.querySelectorAll(".mix-input").forEach(el => {
  el.addEventListener("change", () => normalizeMixInput(el));
});
document.querySelectorAll(".mix-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.target);
    const step = parseInt(btn.dataset.step, 10);
    const before = el.value;
    const n = parseInt(el.value, 10);
    if (Number.isNaN(n)) {
      if (step > 0) el.value = 1;              // Any → 1
    } else {
      const next = n + step;
      el.value = next < 0 ? "" : Math.min(MIX_LIMIT_MAX, next);   // 0 → Any
    }
    if (el.value !== before) bumpNumber(el, step);
  });
});

// ── Must-take chips (type a code, press Enter → crimson chip with ✕) ─────────

const mustInputEl = document.getElementById("mustTakeInput");
const mustHiddenEl = document.getElementById("mustTake");
const mustChipsEl = document.getElementById("mustChips");
const mustMsgEl = document.getElementById("mustMsg");
const mustList = [];

function renderMustChips(newTokens = []) {
  mustChipsEl.innerHTML = mustList.map((t, i) =>
    `<span class="must-chip${newTokens.includes(t) ? " chip-in" : ""}">${esc(t)}<button type="button" data-i="${i}" aria-label="Remove ${esc(t)}">✕</button></span>`
  ).join("");
  mustHiddenEl.value = mustList.join(",");   // recommend() reads this
}

function addMustTokens(text) {
  const tokens = text.split(/[,\s]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
  const notFound = [];
  const added = [];
  for (const t of tokens) {
    const exists = window.COURSES.some(c => c.id.toUpperCase() === t || codeOf(c) === t);
    if (!exists) { notFound.push(t); continue; }
    if (!mustList.includes(t)) { mustList.push(t); added.push(t); }
  }
  mustMsgEl.textContent = notFound.length ? `Course not found: ${notFound.join(", ")}` : "";
  renderMustChips(added);
}

/** Remove chip i, with a short shrink-out animation first. */
function removeMustChip(i) {
  const chip = mustChipsEl.children[i];
  const done = () => { mustList.splice(i, 1); renderMustChips(); };
  if (!chip || reduceMotion()) { done(); return; }
  chip.classList.add("chip-out");
  chip.addEventListener("animationend", done, { once: true });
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
  removeMustChip(Number(btn.dataset.i));
  mustInputEl.focus();
});
document.querySelector(".must-box").addEventListener("click", e => {
  if (e.target === e.currentTarget || e.target === mustChipsEl) mustInputEl.focus();
});

// On load, sync the hidden field with the (empty) chip list — browsers may restore old form values on reload
renderMustChips();

document.getElementById("recommend").addEventListener("click", recommend);
