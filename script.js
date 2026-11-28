const S = window.SITE;
const $ = (id) => document.getElementById(id);
const EDIT = ["localhost", "127.0.0.1", ""].includes(location.hostname) || /[?&]edit\b/.test(location.search);
const isTodo = (v) => !v || /^\s*TODO/i.test(v);

function el(tag, props = {}, children = []) {
  const n = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "text") n.textContent = v;
    else if (k === "class") n.className = v;
    else n.setAttribute(k, v);
  });
  children.forEach((c) => n.appendChild(c));
  return n;
}
function setLink(id, url) { const a = $(id); if (!a) return; if (url) a.href = url; else a.style.display = "none"; }
function chips(list, small) {
  return el("div", { class: "chips" }, list.map((t) => el("span", { class: "chip" + (small ? " sm" : ""), text: t })));
}
const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const metaLine = (p) => fmt(p.publishedAt) + (p.readTimeInMinutes ? ` · ${p.readTimeInMinutes} min read` : "");
const ext = (u) => (/^https?:\/\//.test(u) ? u : `https://${u}`);

const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 })
  : null;
function reveal(n) { n.classList.add("reveal"); io ? io.observe(n) : n.classList.add("in"); return n; }

// image with designed fallback tile
function media(src, label, cls) {
  const box = el("div", { class: cls });
  const ph = () => {
    box.innerHTML = ""; box.classList.add("ph");
    box.appendChild(el("span", { class: "phl", text: label.replace(/[^A-Za-z0-9✎]/g, "").slice(0, 2).toUpperCase() }));
    if (EDIT && src) box.appendChild(el("small", { text: `add ${src}` }));
  };
  if (!src) { ph(); return box; }
  const img = el("img", { src, alt: label, loading: "lazy" });
  img.onerror = ph;
  box.appendChild(img);
  return box;
}

/* ---------- hero ---------- */
function typeLoop(words) {
  const t = $("typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { t.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  (function tick() {
    const word = words[w];
    i += del ? -1 : 1;
    t.textContent = word.slice(0, i);
    let d = del ? 35 : 75;
    if (!del && i === word.length) { del = true; d = 1500; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
    setTimeout(tick, d);
  })();
}

function renderHero() {
  const gh = `https://github.com/${S.github}`;
  const blog = S.hashnode && `https://${S.hashnode.replace(/^https?:\/\//, "")}`;
  document.title = `${S.name} | ${S.role}`;
  $("brand").textContent = S.name;
  $("firstName").textContent = S.name.split(" ")[0];
  $("heroSub").textContent = S.intro || S.about;
  $("fNowText").textContent = S.experience[0].company;
  $("footer").textContent = `© ${new Date().getFullYear()} ${S.name}`;

  if (isTodo(S.location) && !EDIT) $("locChip").style.display = "none";
  $("heroLoc").textContent = S.location || "Add your location";

  const img = $("photoImg");
  img.onerror = () => { img.onerror = null; img.src = S.avatar; };
  img.src = S.photo || S.avatar;

  setLink("pillGithub", gh); setLink("navResume", S.resume); setLink("heroResume", S.resume);
  setLink("githubAll", gh); setLink("blogAll", blog);
  $("footMail").href = `mailto:${S.email}`;

  const links = [{ label: "GitHub", url: gh }, blog && { label: "Blog", url: blog }, ...S.socials, { label: S.email, url: `mailto:${S.email}` }].filter(Boolean);
  links.forEach((s) => {
    const ext = !s.url.startsWith("mailto:");
    const attrs = ext ? { href: s.url, target: "_blank", rel: "noopener", text: s.label + " ↗" } : { href: s.url, text: s.label };
    $("heroSocial").appendChild(el("a", attrs));
    if (ext) $("footLinks").appendChild(el("a", { href: s.url, target: "_blank", rel: "noopener", text: s.label + " ↗" }));
  });

  typeLoop(S.roles && S.roles.length ? S.roles : ["things that scale"]);
}

/* ---------- about ---------- */
function renderAbout() {
  const box = $("aboutText");
  (S.aboutParagraphs || []).forEach((p) => {
    if (isTodo(p)) { if (EDIT) box.appendChild(el("p", { class: "sub todo", text: "✏️ " + p })); return; }
    box.appendChild(reveal(el("p", { class: "sub", text: p })));
  });
  if (!box.children.length) box.appendChild(el("p", { class: "sub", text: S.about }));
  if (S.quote) box.appendChild(reveal(el("blockquote", { class: "quote" }, [
    el("p", { text: "“" + S.quote.text + "”" }), el("cite", { text: "— " + S.quote.by })])));

  (S.facts || []).forEach((f) => {
    const todo = isTodo(f.v);
    if (todo && !EDIT) return;
    $("facts").appendChild(reveal(el("div", { class: "fact" + (todo ? " todo" : "") }, [
      el("small", { text: f.k }), el("b", { text: todo ? "✏️ " + f.v : f.v })])));
  });

  let rows = 0;
  (S.now || []).forEach((n) => {
    const todo = isTodo(n.v);
    if (todo && !EDIT) return;
    rows++;
    const val = todo ? el("span", { text: "✏️ " + n.v })
      : n.url ? el("a", { href: n.url, target: "_blank", rel: "noopener", class: "ulink", text: n.v + " ↗" })
      : el("span", { text: n.v });
    $("now").appendChild(el("div", { class: "nrow" + (todo ? " todo" : "") }, [el("small", { text: n.k }), val]));
  });
  if (!rows) $("nowCard").hidden = true;

  const certs = S.certifications || [];
  if (certs.length || EDIT) {
    $("certWrap").hidden = false;
    certs.forEach((c) => {
      const label = `${c.name}${c.issuer ? " · " + c.issuer : ""}${c.year ? " · " + c.year : ""}`;
      $("certs").appendChild(c.url
        ? el("a", { class: "chip", href: c.url, target: "_blank", rel: "noopener", text: label + " ↗" })
        : el("span", { class: "chip", text: label }));
    });
    if (!certs.length) $("certs").appendChild(el("span", { class: "chip todo", text: "✏️ Add certifications in config.js" }));
  }

  (S.achievements || []).forEach((a) => $("hl").appendChild(reveal(el("div", { class: "hlc", text: a }))));
}

/* ---------- skills ---------- */
function renderSkills() {
  const groups = S.skillGroups && S.skillGroups.length ? S.skillGroups : [{ title: "Skills", items: S.skills }];
  groups.forEach((g) => $("sgrid").appendChild(reveal(el("div", { class: "scard" }, [el("h4", { text: g.title }), chips(g.items)]))));
  const all = [...new Set(groups.flatMap((g) => g.items))];
  [...all, ...all].forEach((s) => $("track").appendChild(el("span", { text: s })));
}

/* ---------- experience timeline ---------- */
function renderExperience() {
  const items = [...S.experience];
  const ed = S.education;
  items.push({ role: ed.degree, company: ed.school, period: ed.period, location: "Bangalore", points: [ed.note], stack: [] });
  items.forEach((j, i) => {
    const cur = i === 0;
    const badge = (S.badges || {})[j.company];
    const right = el("div", { class: "hr" }, [
      ...(cur ? [el("span", { class: "chipnew", text: "CURRENT" })] : []),
      ...(badge ? [el("span", { class: "badge", text: badge })] : []),
      el("span", { class: "chev", text: "+" })
    ]);
    const head = el("button", { class: "thead", "aria-expanded": cur ? "true" : "false" }, [
      el("div", {}, [el("h3", { text: `${j.role} · ${j.company}` }), el("span", { class: "muted", text: `${j.period} · ${j.location}` })]),
      right
    ]);
    const inner = el("div", { class: "tin" }, [el("ul", {}, j.points.map((p) => el("li", { text: p })))]);
    if (j.stack && j.stack.length) inner.appendChild(chips(j.stack, true));
    const item = el("article", { class: "tli" + (cur ? " open cur" : "") }, [
      el("i", { class: "tdot" }), head, el("div", { class: "tbody" }, [el("div", { class: "tmask" }, [inner])])
    ]);
    head.addEventListener("click", () => {
      const o = item.classList.toggle("open");
      head.setAttribute("aria-expanded", String(o));
    });
    $("tl").appendChild(reveal(item));
  });
}

/* ---------- projects ---------- */
function projectCard(r) {
  const o = (S.projectOverrides || {})[r.name] || {};
  const desc = o.description || r.description || (EDIT ? "TODO: add a description in config.js (projectOverrides)" : "");
  const body = el("div", { class: "pbody" }, [el("h3", { text: o.title || r.name })]);
  if (desc) body.appendChild(el("p", { class: isTodo(desc) ? "todo" : "", text: isTodo(desc) ? "✏️ " + desc : desc }));
  if (o.tags) body.appendChild(chips(o.tags, true));
  const links = el("div", { class: "plinks" }, [el("a", { href: r.html_url, target: "_blank", rel: "noopener", text: "Code ↗" })]);
  const live = o.live || r.homepage;
  if (live) links.appendChild(el("a", { href: ext(live), target: "_blank", rel: "noopener", text: "Live ↗" }));
  body.appendChild(links);
  return reveal(el("article", { class: "pcard" }, [media(o.image, o.title || r.name, "pimg"), body]));
}

async function loadProjects() {
  const grid = $("projectGrid");
  const featured = (S.featuredRepos || []).map((f) => (f.includes("/") ? f : `${S.github}/${f}`));
  try {
    const pinned = (await Promise.allSettled(
      featured.map((f) => fetch(`https://api.github.com/repos/${f}`).then((r) => (r.ok ? r.json() : Promise.reject())))
    )).filter((x) => x.status === "fulfilled").map((x) => x.value);
    const seen = new Set(pinned.map((r) => r.full_name.toLowerCase()));
    let rest = [];
    const res = await fetch(`https://api.github.com/users/${S.github}/repos?per_page=100&sort=updated`);
    if (res.ok) {
      rest = (await res.json())
        .filter((r) => !r.fork && r.name !== S.github && r.name !== `${S.github}.github.io` && !seen.has(r.full_name.toLowerCase()))
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at));
    }
    const repos = [...pinned, ...rest].slice(0, 6);
    grid.innerHTML = "";
    if (!repos.length) throw new Error("none");
    repos.forEach((r) => grid.appendChild(projectCard(r)));
  } catch (e) {
    grid.textContent = "Couldn't load projects right now. See my GitHub profile instead.";
  }
}

/* ---------- writing ---------- */
function showPosts(posts) {
  const wrap = $("postWrap");
  wrap.innerHTML = "";
  const [first, ...rest] = posts;
  wrap.appendChild(reveal(el("a", { class: "feat", href: first.url, target: "_blank", rel: "noopener" }, [
    media(first.coverImage && first.coverImage.url, "✎", "fimg"),
    el("div", { class: "ftxt" }, [
      el("span", { class: "chipnew", text: "LATEST ARTICLE" }),
      el("h3", { text: first.title }),
      ...(first.brief ? [el("p", { text: first.brief })] : []),
      el("div", { class: "meta", text: metaLine(first) }),
      el("span", { class: "readmore", text: "Read article →" })
    ])
  ])));
  const rows = el("div", { class: "rows" });
  rest.forEach((p) => rows.appendChild(reveal(el("a", { class: "prow", href: p.url, target: "_blank", rel: "noopener" }, [
    el("h3", { text: p.title }), el("span", { text: metaLine(p) })]))));
  wrap.appendChild(rows);
  // hero floating card
  $("fPostTitle").textContent = first.title;
  $("fPost").href = first.url;
}

async function loadPosts() {
  if (!S.hashnode) { $("writing").style.display = "none"; $("fPost").style.display = "none"; return; }
  if ((S.fallbackPosts || []).length) showPosts(S.fallbackPosts);   // instant, never empty
  const host = S.hashnode.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const query = `query($host:String!){publication(host:$host){posts(first:6){edges{node{title brief url publishedAt readTimeInMinutes coverImage{url}}}}}}`;
  try {
    const res = await fetch("https://gql.hashnode.com", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { host } })
    });
    const json = await res.json();
    const posts = json.data.publication.posts.edges.map((e) => e.node);
    if (posts.length) showPosts(posts);
  } catch (e) { /* keep fallback */ }
}

/* ---------- UI behaviour ---------- */
function toast(msg) {
  const t = el("div", { class: "toast", text: msg });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

function initUI() {
  // theme
  const root = document.documentElement;
  const apply = (t) => { root.dataset.theme = t; $("theme").textContent = t === "dark" ? "Light" : "Dark"; };
  apply(root.dataset.theme || "light");
  $("theme").addEventListener("click", () => {
    const n = root.dataset.theme === "dark" ? "light" : "dark";
    apply(n);
    try { localStorage.setItem("theme", n); } catch (e) {}
  });

  // mobile menu
  $("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));
  document.querySelectorAll(".pill a").forEach((a) => a.addEventListener("click", () => $("nav").classList.remove("open")));

  // scroll progress
  const bar = $("progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // scroll-spy
  if (io) {
    const links = [...document.querySelectorAll(".pill a[data-s]")];
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.s === e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["about", "skills", "experience", "projects", "writing"].forEach((id) => { const s = $(id); if (s) spy.observe(s); });
  }

  // copy email
  $("copyMail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(S.email); } catch (e) {}
    toast("Email copied");
  });

  // section headings
  document.querySelectorAll(".sec > .eyebrow, .sec > .big, .foot .big, .foot .sub").forEach(reveal);

  if (EDIT) document.body.appendChild(el("div", { class: "editbadge", text: "✏️ Preview mode: dashed boxes are placeholders you still need to fill in config.js. They are hidden on the live site." }));
}

renderHero();
renderAbout();
renderSkills();
renderExperience();
loadPosts();
loadProjects();
initUI();
