/* Renders the page from data in songs.js and wires up interactions. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Theme ---------- */
$("#themeBtn").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  $('meta[name="theme-color"]').content = next === "light" ? "#f4ecd8" : "#0f131b";
});

/* ---------- Hero ghost lyrics ---------- */
(function ghosts() {
  const rows = [
    "Let my people go · No more driver’s lash for me · We’ll soon be free · ",
    "Many thousand go · No more peck o’ corn · We’ll fight for liberty · ",
    "Tell old Pharaoh · No more, no more · It won’t be long · "
  ];
  const root = $("#ghosts");
  rows.forEach(r => root.append(el("div", "ghost-row", (r + r + r + r))));
})();


/* ---------- Timeline ---------- */
const tl = $("#timeline-list");
TIMELINE.forEach(([d, t, c]) => {
  const li = el("li", "tl-card");
  li.style.setProperty("--c", `var(--${c || "gold"})`);
  li.append(el("span", "date", d), el("p", null, t));
  tl.append(li);
});
$("#tlPrev").onclick = () => tl.scrollBy({ left: -320, behavior: "smooth" });
$("#tlNext").onclick = () => tl.scrollBy({ left: 320, behavior: "smooth" });

/* ---------- Claims ---------- */
const cl = $("#claims");
CLAIMS.forEach((c, i) => cl.append(el("div", "claim reveal", `<span class="n">${i + 1}</span><h3 style="font-size:var(--step-1);margin-bottom:.4em">${c[0]}</h3><p>${c[1]}</p>`)));

/* ---------- Sources & credits ---------- */
const sl = $("#sources-list");
SOURCE_LIST.forEach(s => sl.append(el("li", "reveal", `${s.full} <a href="${s.url}" target="_blank" rel="noopener">Open ↗</a>`)));
const cr = $("#credits-list");
Object.values(IMAGES).forEach(i => cr.append(el("li", null, `${i.alt.split(".")[0]}: ${i.credit} <a href="${i.link}" target="_blank" rel="noopener">Source ↗</a>`)));


/* ---------- Songs ---------- */
const THEME_COLOR = {};
const songsRoot = $("#songpanels");

function fmt(s) { if (!isFinite(s)) return "0:00"; const m = Math.floor(s / 60); return m + ":" + String(Math.floor(s % 60)).padStart(2, "0"); }

let VOL = 0.8, volN = 0;
function player(audio) {
  const w = el("div", "player");
  const a = new Audio(); a.preload = "none"; a.src = audio.src;
  const play = el("button", "play", "▶"); play.type = "button"; play.setAttribute("aria-label", "Play or pause: " + audio.label);
  const meta = el("div", "meta");
  meta.append(el("div", "title", audio.label));
  const range = el("input"); range.type = "range"; range.min = 0; range.max = 1000; range.value = 0; range.setAttribute("aria-label", "Seek");
  meta.append(range);
  const vol = el("div", "vol");
  const vr = el("input"); vr.type = "range"; vr.min = 0; vr.max = 100; vr.value = Math.round(VOL * 100); vr.id = "vol" + (++volN);
  vr.setAttribute("aria-label", "Volume");
  const vl = el("label", null, "Volume"); vl.htmlFor = vr.id;
  vol.append(vl, vr); meta.append(vol);
  a.volume = VOL;
  vr.addEventListener("input", () => { VOL = vr.value / 100; $$("audio").forEach(x => (x.volume = VOL)); $$(".vol input").forEach(x => (x.value = vr.value)); });
  const time = el("div", "time", "0:00");
  w.append(play, meta, time);
  play.onclick = () => { if (a.paused) { $$("audio").forEach(x => x.pause()); a.play(); } else a.pause(); };
  a.addEventListener("play", () => (play.textContent = "❚❚"));
  a.addEventListener("pause", () => (play.textContent = "▶"));
  a.addEventListener("ended", () => (play.textContent = "▶"));
  a.addEventListener("timeupdate", () => { if (a.duration) { range.value = (a.currentTime / a.duration) * 1000; } time.textContent = fmt(a.currentTime) + " / " + fmt(a.duration); });
  a.addEventListener("loadedmetadata", () => (time.textContent = "0:00 / " + fmt(a.duration)));
  range.addEventListener("input", () => { if (a.duration) a.currentTime = (range.value / 1000) * a.duration; });
  document.body.append(a); // so $$("audio") can find it
  return w;
}

SONGS.forEach(song => {
  const sec = el("section", "song");
  sec.id = song.id; sec.dataset.song = song.id;
  sec.setAttribute("role", "tabpanel"); sec.setAttribute("aria-labelledby", "tab-" + song.id);
  sec.hidden = true; sec.tabIndex = -1;

  /* top: headline + figure */
  const top = el("div", "song-top reveal");
  const left = el("div");
  left.append(
    el("span", "songnum", String(song.number)),
    el("p", "eyebrow", `Song ${song.number} of 3 · ${song.era}`),
    el("h2", null, song.title),
    el("p", "alt", song.alt),
    el("p", "lead", song.blurb)
  );
  top.append(left);
  const img = IMAGES[song.id];
  if (img) {
    const fig = el("figure", "figure");
    fig.innerHTML = `<div class="frame" style="aspect-ratio:${img.ratio || "4/3"}"><img style="object-position:${img.pos || "center"}" src="${img.src}" alt="${img.alt}" loading="lazy" decoding="async"></div><figcaption>${img.caption} <a href="${img.link}" target="_blank" rel="noopener">${img.credit}</a></figcaption>`;
    top.append(fig);
  }
  sec.append(top);

  /* context cards */
  const grid = el("div", "context-grid reveal");
  song.context.forEach(([h, p]) => grid.append(el("div", "ctx-card", `<h3>${h}</h3><p>${p}</p>`)));
  sec.append(grid);

  if (song.pay) sec.append(payBlock());

  /* listen */
  const listen = el("div", "listen reveal");
  listen.append(el("p", "listen-h", "Listen"));
  if (song.audio) {
    listen.append(player(song.audio));
    listen.append(el("p", "cap warn", song.audio.caveat + ` <a href="${song.audio.page}" target="_blank" rel="noopener">Recording source ↗</a>`));
  } else {
    listen.append(player(FALLBACK_AUDIO));
    listen.append(el("p", "cap warn", `There is no recording of this song from the 1860s. The clip above is a later performance by the Fisk Jubilee Singers, a Black choir that kept spirituals alive. It shows the tradition this song belongs to, not how it sounded in camp. <a href="${FALLBACK_AUDIO.page}" target="_blank" rel="noopener">Recording source ↗</a>. More spirituals: <a href="https://www.loc.gov/collections/songs-of-america/articles-and-essays/musical-styles/ritual-and-worship/spirituals/" target="_blank" rel="noopener">Library of Congress ↗</a>`));
  }
  sec.append(listen);

  /* workspace */
  const work = el("div", "work reveal");
  const wh = el("div", "work-head");
  wh.append(el("h3", null, "Lyrics & notes"));
  const counter = el("span", "cap", "Hover over a line to begin");
  const rm = el("button", "btn ghost small", "Show all notes"); rm.type = "button"; rm.setAttribute("aria-pressed", "false");
  rm.onclick = () => { const on = work.classList.toggle("reading"); rm.setAttribute("aria-pressed", String(on)); rm.textContent = on ? "Hide inline notes" : "Show all notes"; };
  const wtools = el("div", "wtools"); wtools.append(counter, rm);
  wh.append(wtools);
  work.append(wh);
  work.append(el("p", "cap", song.versionNote));


  const layout = el("div", "layout");
  const lyrics = el("div", "lyrics");
  const wrap = el("div", "panel-wrap");
  const panel = el("aside", "panel"); panel.setAttribute("aria-live", "polite");
  wrap.append(panel);

  const lines = [];
  let pinned = null, current = -1;

  function placeholder() {
    panel.innerHTML = `<p class="placeholder">Hover over, tap, or tab to a lyric line to read what it may have meant.</p><p class="hintkeys"><kbd>↑</kbd> <kbd>↓</kbd> move between lines · <kbd>Enter</kbd> or click keeps a note open · <kbd>Esc</kbd> closes it</p>`;
  }
  placeholder();

  function show(i, fromPin) {
    const btn = lines[i], l = btn._line;
    current = i;
    lines.forEach(b => b.classList.remove("on"));
    btn.classList.add("on");
    counter.textContent = `Line ${i + 1} of ${lines.length}`;
    panel.innerHTML = "";
    const q = el("blockquote", null, l.t);
    const note = el("p", "note", l.n);
    const src = el("p", "src", "Source: " + l.src.map(k => SOURCES[k]).join(" · "));
    const step = el("div", "step");
    const pv = el("button", null, "← Previous"); pv.type = "button"; pv.onclick = () => go(i - 1);
    const nx = el("button", null, "Next →"); nx.type = "button"; nx.onclick = () => go(i + 1);
    step.append(pv, el("span", null, `${i + 1} / ${lines.length}`), nx);
    const cp = el("button", "copylink", "Copy link to this line"); cp.type = "button";
    cp.onclick = () => {
      const url = location.href.split("#")[0] + "#" + song.id + "-" + (i + 1);
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => (cp.textContent = "Link copied ✓"), () => { cp.textContent = url; });
    };
    panel.append(q, note, src, cp, step);
    panel.classList.remove("flash"); void panel.offsetWidth; panel.classList.add("flash");
  }
  function go(i) {
    if (i < 0 || i >= lines.length) return;
    lines[i].focus({ preventScroll: false });
    show(i);
  }

  song.stanzas.forEach(st => {
    const stz = el("div", "stanza");
    st.forEach(l => {
      const b = el("button", "line", l.t);
      b.type = "button"; b._line = l;
      const idx = lines.length;
      b.addEventListener("mouseenter", () => { if (pinned === null) show(idx); });
      b.addEventListener("focus", () => { if (pinned === null) show(idx); });
      b.addEventListener("click", () => {
        if (pinned === idx) { pinned = null; b.classList.remove("pinned"); }
        else { lines.forEach(x => x.classList.remove("pinned")); pinned = idx; b.classList.add("pinned"); }
        show(idx);
      });
      b.addEventListener("keydown", e => {
        if (e.key === "ArrowDown") { e.preventDefault(); go(idx + 1); }
        if (e.key === "ArrowUp") { e.preventDefault(); go(idx - 1); }
        if (e.key === "Escape") { pinned = null; lines.forEach(x => x.classList.remove("pinned")); }
      });
      lines.push(b); stz.append(b);
      const inl = el("div", "inline-note");
      inl.innerHTML = `${l.n} <span class="src">Source: ${l.src.map(k => SOURCES[k]).join(" · ")}</span>`;
      stz.append(inl);
    });
    lyrics.append(stz);
  });
  sec._lines = lines; sec._show = i => { if (lines[i]) { lines[i].scrollIntoView({ block: "center" }); show(i); } };
  /* when pinned, hovering another line changes selection only on click; simplest: unpin when pointer leaves the lyrics for 0ms isn't needed */

  layout.append(lyrics, wrap);
  work.append(layout);
  sec.append(work);

  /* next-song button */
  const idx = SONGS.indexOf(song), nxt = SONGS[idx + 1];
  const foot = el("div", "song-foot");
  if (nxt) {
    const b = el("button", "btn", `Next song: ${nxt.title} →`); b.type = "button";
    b.onclick = () => activate(nxt.id, true);
    foot.append(b);
  } else {
    const b = el("a", "btn", "See the big idea ↓"); b.href = "#thesis";
    foot.append(b);
  }
  if (idx > 0) {
    const p = el("button", "btn ghost", `← ${SONGS[idx - 1].title}`); p.type = "button";
    p.onclick = () => activate(SONGS[idx - 1].id, true);
    foot.prepend(p);
  }
  sec.append(foot);
  songsRoot.append(sec);
});

/* ---------- Song tabs ---------- */
const tabbar = $("#tabbar");
const tabs = SONGS.map((s, i) => {
  const t = el("button", "tab", `<span class="n">${s.number}</span><span class="t">${s.title}</span><span class="e">${s.era.split(",")[0]}</span>`);
  t.type = "button"; t.id = "tab-" + s.id; t.setAttribute("role", "tab");
  t.setAttribute("aria-controls", s.id); t.dataset.song = s.id;
  t.onclick = () => activate(s.id, false);
  t.addEventListener("keydown", e => {
    let j = null;
    if (e.key === "ArrowRight") j = (i + 1) % SONGS.length;
    if (e.key === "ArrowLeft") j = (i - 1 + SONGS.length) % SONGS.length;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = SONGS.length - 1;
    if (j !== null) { e.preventDefault(); activate(SONGS[j].id, false); tabs[j].focus(); }
  });
  tabbar.append(t);
  return t;
});
let activeSong = null;
function activate(id, scrollToTop, updateHash = true) {
  if (!SONGS.some(s => s.id === id)) return;
  activeSong = id;
  tabs.forEach(t => {
    const on = t.dataset.song === id;
    t.setAttribute("aria-selected", on ? "true" : "false");
    t.tabIndex = on ? 0 : -1;
    t.classList.toggle("on", on);
  });
  $$("#songpanels > section").forEach(p => {
    const on = p.id === id;
    p.hidden = !on;
    if (on) { $$(".reveal", p).forEach(r => r.classList.add("in")); }
  });
  $("#songs").dataset.active = id;
  $$("#navlinks a").forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + id));
  if (updateHash) history.replaceState(null, "", "#" + id);
  if (scrollToTop) $("#songs").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}
function routeHash() {
  const raw = location.hash.slice(1);
  const m = raw.match(/^([a-z]+)-(\d+)$/);
  const id = m ? m[1] : raw;
  if (SONGS.some(s => s.id === id)) {
    activate(id, !m, false);
    if (m) setTimeout(() => $("#" + id)._show(+m[2] - 1), 200);
    return true;
  }
  return false;
}
addEventListener("hashchange", routeHash);
if (!routeHash()) activate(SONGS[0].id, false, false);
else addEventListener("load", () => setTimeout(() => $("#songs").scrollIntoView({ block: "start" }), 150));

/* ---------- Pay block ---------- */
function payBlock() {
  const w = el("div", "pay reveal");
  w.innerHTML = `
    <h3>The pay gap</h3>
    <p>When Black men joined the Union Army, they were promised the same pay as white soldiers. They did not get it. Here is the monthly pay in 1863 (National Archives):</p>
    <div class="bars" role="img" aria-label="White soldier: 13 dollars a month. Black soldier: 10 dollars minus 3 dollars for clothing, which is 7 dollars.">
      <div class="bar-row"><span>White soldier</span><div class="track"><div class="bar white" style="width:100%">$13</div></div></div>
      <div class="bar-row"><span>Black soldier</span><div class="track"><div class="bar black" style="width:53.8%">$10 − $3 = $7</div></div></div>
    </div>
    <div class="slider-row">
      <label for="gapMonths">Slide to see how the gap adds up over time: <output id="gapMonthsOut">6</output> months</label>
      <input id="gapMonths" type="range" min="1" max="18" value="6">
      <p class="gap-out" id="gapOut"></p>
      <p class="cap">The difference is $6 a month ($13 − $7). The 54th Massachusetts refused to take lower pay for about 18 months. In June 1864 Congress granted equal pay and made it retroactive, so earlier service was covered too (National Archives). Higginson notes that some men who had been enslaved in April 1861 were still treated differently on a related payment, the enlistment bounty. These numbers are simple math from the Archives’ figures, not an official total.</p>
    </div>`;
  const s = $("#gapMonths", w), out = $("#gapOut", w), mo = $("#gapMonthsOut", w);
  const upd = () => {
    const n = +s.value; mo.textContent = n;
    out.innerHTML = `Equal pay would have been <strong>$${13 * n}</strong>. At the lower rate: <strong>$${7 * n}</strong>. Shortfall: <strong>$${6 * n}</strong>.`;
  };
  s.addEventListener("input", upd); upd();
  return w;
}

/* ---------- Scroll: progress, spy, reveal ---------- */
const bar = $("#progress");
const links = $$("#navlinks a");
const targets = links.map(a => $(a.getAttribute("href")));
function onScroll() {
  const h = document.documentElement;
  bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const spy = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle("current", a.getAttribute("href") === "#" + e.target.id));
      const cur = $("#navlinks a.current"), nl = $("#navlinks");
      if (cur) nl.scrollTo({ left: cur.offsetLeft - nl.clientWidth / 2 + cur.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
targets.forEach(t => t && spy.observe(t));

const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .08 });
$$(".reveal").forEach(n => rv.observe(n));

/* nav links for songs: always switch tab, even if the hash is unchanged */
$$("#navlinks a").forEach(a => {
  const id = a.getAttribute("href").slice(1);
  if (SONGS.some(s => s.id === id)) a.addEventListener("click", e => { e.preventDefault(); activate(id, true); });
});
