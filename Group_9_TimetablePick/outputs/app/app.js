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

// ── Main recommendation logic ────────────────────────────────────────────────

function recommend() {
  const freeDays = [...document.querySelectorAll('input[name="freeDay"]:checked')].map(el => el.value);
  normalizeCredits(document.activeElement);   // clamp typed credit values before reading them
  const creditMin = parseInt(document.getElementById("creditMin").value);
  const creditMax = parseInt(document.getElementById("creditMax").value);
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
  const codeOf = c => (c.code || c.id).toUpperCase();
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
    out.innerHTML = '<p class="msg">No conflict-free timetable found for your constraints. Try widening your credit range or removing a free day.</p>';
    return;
  }

  // Render results
  timetables.forEach((courses, idx) => {
    const block = document.createElement("div");
    block.className = "timetable-block";
    const totalCr = totalCredits(courses);
    block.innerHTML = `<h3>Option ${idx + 1} <span class="credit-badge">${totalCr} credits</span></h3>`;

    const grid = buildGrid(courses);
    block.appendChild(grid);

    // Reason cards
    for (const course of courses) {
      const card = document.createElement("div");
      card.className = "card" + (course.score === prefs.length && prefs.length > 0 ? " top-match" : "");
      card.innerHTML =
        `<div class="cid">${course.id}</div>` +
        `<div class="ctitle">${course.name} <span class="ccred">(${course.credits} cr)</span></div>` +
        `<div class="cslots">📅 ${course.slots.map(s => s.day + " P" + s.period).join(", ")}</div>` +
        (course.review
          ? `<div class="cworkload">📚 Workload: ${["", "Light", "Moderate", "Heavy"][course.review.workload]} (from ${course.review.count} reviews) · Assignments ${course.grading.assignment}% of grade (syllabus)</div>`
          : "") +
        `<div class="cscore">Preference match: ${course.score} / ${prefs.length || "—"}</div>` +
        `<div class="ctag">🏷 ${course.tagSource}</div>` +
        `<div class="creview">💬 ${course.reviewSnippet}</div>` +
        `<div class="cgrading">Grading satisfaction (fictional KLUE-style): ${"★".repeat(course.tags["grading-satisfaction"])}${"☆".repeat(3 - course.tags["grading-satisfaction"])}</div>`;
      block.appendChild(card);
    }
    out.appendChild(block);
  });
}

// ── Grid renderer ────────────────────────────────────────────────────────────

function buildGrid(courses) {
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
      return c ? `<td class="slot filled" title="${c.name}">${c.id}</td>` : `<td class="slot"></td>`;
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

document.getElementById("recommend").addEventListener("click", recommend);
