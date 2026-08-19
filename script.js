const root = document.documentElement;
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let theme = prefersDark ? "dark" : "light";
root.setAttribute("data-theme", theme);
const sunPath = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const moonPath = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
const themeIcon = document.getElementById("themeIcon");
function paintIcon(){ themeIcon.innerHTML = theme === "dark" ? moonPath : sunPath; }
paintIcon();
document.getElementById("themeToggle").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", theme);
  paintIcon();
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    ["realtime","funnel","retention"].forEach(id => {
      document.getElementById("tab-" + id).style.display = (id === tab.dataset.tab) ? "block" : "none";
    });
  });
});

const barsData = [22,35,28,41,55,48,62,58,70,64,52,40];
const barsEl = document.getElementById("barsChart");
const maxBar = Math.max(...barsData);
barsData.forEach(v => {
  const b = document.createElement("div");
  b.className = "bar";
  b.style.height = (v / maxBar * 100) + "%";
  barsEl.appendChild(b);
});

const paths = ["/pricing","/docs","/signup","/blog/one","/dashboard","/settings","/api/keys","/blog/two"];
const countries = ["US","DE","IN","BR","GB","JP","CA","FR"];
const events = [
  {type:"page_view", cls:"ev-view"}, {type:"page_view", cls:"ev-view"},
  {type:"signup", cls:"ev-signup"}, {type:"page_view", cls:"ev-view"}, {type:"click", cls:"ev-view"},
];
const tickerBody = document.getElementById("tickerBody");
const tickerCount = document.getElementById("tickerCount");
const tickerRate = document.getElementById("tickerRate");
let count = 812;
tickerCount.textContent = count.toLocaleString();
function pad(n){ return n < 10 ? "0"+n : n; }
function addRow(){
  const now = new Date();
  const time = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
  const ev = events[Math.floor(Math.random()*events.length)];
  const path = paths[Math.floor(Math.random()*paths.length)];
  const country = countries[Math.floor(Math.random()*countries.length)];
  const row = document.createElement("div");
  row.className = "ticker-row";
  row.innerHTML = `<span>${time}</span><b class="${ev.cls}">${ev.type}</b><span>${path}</span><span>${country}</span>`;
  tickerBody.insertBefore(row, tickerBody.firstChild);
  while (tickerBody.children.length > 7) tickerBody.removeChild(tickerBody.lastChild);
  count += 1;
  tickerCount.textContent = count.toLocaleString();
  tickerRate.textContent = (30 + Math.floor(Math.random()*8));
}
for (let i=0;i<5;i++) addRow();
setInterval(addRow, 1900);

const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let pos = 0;
const overlay = document.getElementById("eggOverlay");
function spawnConfetti(){
  const colors = ["#B0491F","#1E7A58","#15161A","#E08152"];
  for (let i=0;i<24;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random()*100 + "vw";
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.transform = `rotate(${Math.random()*360}deg)`;
    document.body.appendChild(c);
    const duration = 1400 + Math.random()*1200;
    c.animate([
      { transform: c.style.transform + " translateY(0)", opacity: 1 },
      { transform: c.style.transform + ` translateY(100vh)`, opacity: 0.8 }
    ], { duration, easing:"ease-in" });
    setTimeout(() => c.remove(), duration);
  }
}
window.addEventListener("keydown", (e) => {
  pos = (e.key === seq[pos]) ? pos + 1 : (e.key === seq[0] ? 1 : 0);
  if (pos === seq.length){
    pos = 0;
    overlay.classList.add("show");
    spawnConfetti();
  }
});
overlay.addEventListener("click", () => overlay.classList.remove("show"));
