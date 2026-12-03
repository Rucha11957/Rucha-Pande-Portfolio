// ====== SETTINGS: change this to your GitHub username ======
const GITHUB_USERNAME = "YOUR-GITHUB-USERNAME";

const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;
document.getElementById("themeToggle").addEventListener("click", () => {
  const dark = root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = dark ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
});

const links = document.getElementById("navLinks"), menu = document.getElementById("menuToggle");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", links.classList.toggle("open")));
links.addEventListener("click", () => { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); });

document.getElementById("year").textContent = new Date().getFullYear();

// scroll progress
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
}, { passive: true });

// typing in the notebook cell (home page only)

const typed = document.getElementById("typed"), out = document.getElementById("out");
if (typed) {
const text = typed.dataset.text;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = text; out.hidden = false;
} else {
  let i = 0;
  setTimeout(function t() {
    typed.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(t, 70); else setTimeout(() => out.hidden = false, 350);
  }, 900);
}
}

// copy email
document.getElementById("copyBtn")?.addEventListener("click", async e => {
  try { await navigator.clipboard.writeText("ruchapande2004@gmail.com"); e.target.textContent = "Copied"; }
  catch { e.target.textContent = "Press Ctrl+C on the email"; }
  setTimeout(() => e.target.textContent = "Copy email", 2000);
});

// latest public repos from GitHub
(async () => {
  const note = document.getElementById("ghNote"), box = document.getElementById("repos");
  if (!note) return;
  if (GITHUB_USERNAME.startsWith("YOUR-")) { note.textContent = "Set GITHUB_USERNAME in script.js to show your repositories here."; return; }
  try {
    const r = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`);
    if (!r.ok) throw 0;
    const repos = (await r.json()).filter(x => !x.fork).slice(0, 6);
    if (!repos.length) { note.textContent = "No public repositories yet."; return; }
    note.textContent = "Pulled live from my public GitHub profile.";
    const esc = s => (s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    box.innerHTML = repos.map(x => `<a class="repo" href="${x.html_url}" target="_blank" rel="noreferrer">
      <h3>${esc(x.name)}</h3><p>${esc(x.description) || "No description yet."}</p>
      <small>${x.language ? `<span>${esc(x.language)}</span>` : ""}<span>★ ${x.stargazers_count}</span></small></a>`).join("");
  } catch { note.textContent = "Couldn't load repositories right now. Visit my GitHub profile instead."; }
})();
