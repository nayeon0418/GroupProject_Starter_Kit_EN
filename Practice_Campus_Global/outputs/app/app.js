// Campus Global · Deadline Helper · prototype v0.2 (FICTIONAL EXAMPLE)
// v0.2 fixes (T-07): passed deadlines are marked; an empty question shows no cards.

function daysBetween(fromISO, toISO) {
  const a = new Date(fromISO + "T00:00:00");
  const b = new Date(toISO + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

function findNotices(question) {
  const q = " " + question.toLowerCase().replace(/[^a-z0-9가-힣\s]/g, " ") + " ";
  return window.NOTICES.filter(n =>
    n.keywords.some(k => q.includes(" " + k + " ") || q.includes(" " + k + "s "))
  );
}

function render() {
  const question = document.getElementById("question").value.trim();
  const today = document.getElementById("today").value;
  const out = document.getElementById("results");
  out.innerHTML = "";

  if (question === "") {                       // AC-04
    out.innerHTML = '<p class="msg">Please type a question.</p>';
    return;
  }
  const found = findNotices(question);
  if (found.length === 0) {                     // AC-02
    out.innerHTML = '<p class="msg">Not in our notices. Please ask the International Office.</p>';
    return;
  }
  found.sort((a, b) => a.deadline.localeCompare(b.deadline));  // nearest first
  for (const n of found) {                      // AC-01, AC-03
    const left = daysBetween(today, n.deadline);
    const passed = left < 0;
    const card = document.createElement("div");
    card.className = "card" + (passed ? " passed" : "");
    card.innerHTML =
      '<div class="id">' + n.id + "</div>" +
      '<div class="title">' + n.title + "</div>" +
      '<div class="date">Deadline: ' + n.deadline + "</div>" +
      '<div class="left">' + (passed
        ? "Deadline passed (" + (-left) + " days ago). Contact the " + n.office + "."
        : left + " days left") + "</div>";
    out.appendChild(card);
  }
}

document.getElementById("ask").addEventListener("click", render);
document.getElementById("question").addEventListener("keydown", e => { if (e.key === "Enter") render(); });
document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  document.getElementById("question").value = c.textContent;
  render();
}));
