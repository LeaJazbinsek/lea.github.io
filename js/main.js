/* Site behaviour: language switch, project grid + filters, CV, and the project pages.
   Projects themselves are in js/projects.js. */
{
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Language ---------- */

  // English versions of the fixed texts in index.html (Slovenian is the HTML itself).
  const EN = {
    "nav.work": "Work",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.sketch": "Sketchbook",
    "sketch.text": "Media: watercolour, ink, crayon, calligraphy, digital drawing …",
    "classics.title": "Classics",
    "classics.text": "Pencil drawings: plaster casts, still lifes and figures (speed sketching)",
    "hero.title": "Visual designer with a background in anthropology.",
    "hero.text": "I’m Lea, a master’s student in Graphic and Interactive Communication at the University of Ljubljana. I graduated in ethnology, cultural anthropology and sociology, which is where my curiosity about people comes from. I design identities, patterns, posters and print, and every now and then I pick up a camera.",
    "hero.cta": "See the work",
    "hero.cta2": "Get in touch",
    "about.p1": "I enjoy turning more or less complex ideas into simple, people-centred solutions. Anthropology and sociology taught me to observe people and understand why they act the way they do, and I bring that into design.",
    "about.p2": "I like working in teams where we listen to each other and keep improving. I speak Slovenian and English, and after a year of living in Japan I can also find my way around the language of the Land of the Rising Sun 😉🌸",
    "contact.title": "Let’s get in touch.",
  };
  const UI = {
    all: { sl: "Vse", en: "All" },
    identity: { sl: "Identiteta", en: "Identity" },
    print: { sl: "Tisk", en: "Print" },
    photo: { sl: "Fotografija", en: "Photography" },
    digital: { sl: "Digitalno", en: "Digital" },
    illustration: { sl: "Ilustracija", en: "Illustration" },
    year: { sl: "Leto", en: "Year" },
    back: { sl: "Vsi projekti", en: "All projects" },
    next: { sl: "Naslednji projekt", en: "Next project" },
    gallery: { sl: "Galerija fotografij", en: "Photo gallery" },
    prev: { sl: "Prejšnja fotografija", en: "Previous photo" },
    nextImg: { sl: "Naslednja fotografija", en: "Next photo" },
  };

  const SL = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => (SL[el.dataset.i18n] = el.textContent));

  let lang = "sl";
  try { lang = localStorage.getItem("lang") || (navigator.language.startsWith("sl") ? "sl" : "en"); } catch (e) {}
  const t = (obj) => (obj && (obj[lang] ?? obj.sl)) || "";

  /* ---------- CV (short version; full CV is in the PDFs) ---------- */

  const CV = [
    {
      h: { sl: "Izobrazba", en: "Education" },
      rows: [
        [{ sl: "2025 – danes", en: "2025 – now" }, { sl: "Magistrski študij Grafične in interaktivne komunikacije, NTF, Univerza v Ljubljani", en: "Master’s programme in Graphic and Interactive Communication, Faculty of Natural Sciences and Engineering, University of Ljubljana" }],
        [{ sl: "2021 – 2026", en: "2021 – 2026" }, { sl: "Etnologija in kulturna antropologija ter sociologija, FF, Univerza v Ljubljani", en: "Ethnology and Cultural Anthropology, and Sociology, Faculty of Arts, University of Ljubljana" },
          [
            { href: "files/Lea-Jazbinsek-diploma-etnologija.pdf", sl: "Diplomsko delo: Razvoj mobilnih aplikacij po meri ljudi", en: "Thesis: Human-centred mobile app development (in Slovenian)" },
            { href: "files/Lea-Jazbinsek-diploma-sociologija.pdf", sl: "Diplomsko delo: Avtoetnografska analiza TikToka", en: "Thesis: An autoethnographic analysis of TikTok (in Slovenian)" },
          ]],
        [{ sl: "2018 – 2019", en: "2018 – 2019" }, { sl: "Enoletna izmenjava, AFS Japonska, Tokio", en: "One-year exchange, AFS Japan, Tokyo" }],
        [{ sl: "2016 – 2020", en: "2016 – 2020" }, { sl: "Umetniška gimnazija, Gimnazija Celje – Center", en: "Art Gymnasium (upper secondary art programme), Gimnazija Celje – Center" }],
      ],
    },
    {
      h: { sl: "Izkušnje", en: "Experience" },
      rows: [
        [{ sl: "2025", en: "2025" }, { sl: "Praksa UX/UI oblikovanja, Razum d.o.o., Ljubljana", en: "UX/UI design internship, Razum d.o.o., Ljubljana" }],
        [{ sl: "2024", en: "2024" }, { sl: "Praksa, Oddelek za etnologijo in kulturno antropologijo, FF", en: "Internship, Department of Ethnology and Cultural Anthropology, Faculty of Arts" }],
        [{ sl: "2021", en: "2021" }, { sl: "Vodja kavarne, CTD d.o.o., Ljubljana", en: "Café manager, CTD d.o.o., Ljubljana" }],
        [{ sl: "danes", en: "ongoing" }, { sl: "Prostovoljka, Društvo invalidov Sevnica", en: "Volunteer, Disabled People’s Association Sevnica" }],
      ],
    },
    {
      h: { sl: "Orodja", en: "Tools" },
      rows: [[{ sl: "", en: "" }, { sl: "Adobe Creative Cloud, Affinity, Figma, Procreate, HTML, CSS, JavaScript, Claude, ChatGPT, Gemini", en: "Adobe Creative Cloud, Affinity, Figma, Procreate, HTML, CSS, JavaScript, Claude, ChatGPT, Gemini" }]],
    },
    {
      h: { sl: "Nagrade", en: "Awards" },
      rows: [[{ sl: "2019", en: "2019" }, { sl: "1. mesto v oblikovni kategoriji, tekmovanje »Ali je kaj trden most!?«, FGPA UM", en: "1st place, design category, “Ali je kaj trden most!?” competition, University of Maribor" }]],
    },
  ];

  /* ---------- Rendering ---------- */

  let filter = "all";
  const isHome = !!$("#grid");

  function renderStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = lang === "en" ? EN[k] : SL[k];
    });
    $("#lang").textContent = lang === "sl" ? "EN" : "SL";
    if (!isHome) return;
  }

  function renderFilters() {
    const used = ["all", ...new Set(PROJECTS.flatMap((p) => p.tags))];
    $("#filters").innerHTML = used
      .map((k) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${esc(t(UI[k]))}</button>`)
      .join("");
  }

  function renderGrid() {
    const list = PROJECTS.filter((p) => filter === "all" || p.tags.includes(filter));
    $("#grid").classList.toggle("odd", list.length % 2 === 1);
    $("#grid").innerHTML = list
      .map(
        (p) => `
        <a class="card" href="#${p.slug}">
          <span class="card-img"><img src="${p.cover}" alt="" loading="lazy"></span>
          <span class="card-txt"><strong>${esc(t(p.title))}</strong><span>${esc(t(p.type))}${p.year ? " · " + p.year : ""}</span></span>
        </a>`
      )
      .join("");
  }

  function renderCV() {
    $("#cv").innerHTML = CV.map(
      (g) => `<div class="cv-group"><h3>${esc(t(g.h))}</h3>${g.rows
        .map(([a, b, links = []]) => `<p><span>${esc(t(a))}</span><span>${esc(t(b))}${links
          .map((l) => `<a class="cv-doc" href="${l.href}" target="_blank" rel="noopener">${esc(t(l))} ↗</a>`)
          .join("")}</span></p>`)
        .join("")}</div>`
    ).join("");
  }

  function block(b) {
    if (b.img) return `<figure class="b-img"><img src="${b.img}" alt="${esc(b.alt || "")}" loading="lazy"></figure>`;
    if (b.video)
      return `<figure class="b-img b-video"><video src="${b.video}" autoplay muted loop playsinline controls preload="metadata" aria-label="${esc(b.alt || "")}"></video></figure>`;
    if (b.carousel)
      return `<div class="carousel" tabindex="0" aria-roledescription="carousel" aria-label="${esc(t(UI.gallery))}">
        <div class="track">${b.carousel.map((s, i) => `<img src="${s}" alt="${esc(b.alt || "")} ${i + 1}" loading="${i < 3 ? "eager" : "lazy"}" draggable="false">`).join("")}</div>
        <div class="car-ctl"><button type="button" data-dir="-1" aria-label="${esc(t(UI.prev))}">←</button><span class="car-count">1 / ${b.carousel.length}</span><button type="button" data-dir="1" aria-label="${esc(t(UI.nextImg))}">→</button></div>
      </div>`;
    if (b.split)
      return `<div class="b-split${b.flip ? " flip" : ""}"><div class="split-media ${b.layout || (b.split.length > 1 ? "row" : "single")} n${b.split.length}">${b.split.map((s) => `<img src="${s}" alt="${esc(b.alt || "")}" loading="lazy">`).join("")}</div><div class="split-text">${b.h ? `<h3>${esc(t(b.h))}</h3>` : ""}<p>${esc(t(b.p))}</p></div></div>`;
    // ratios: images of different shapes share one row at the same height, so no empty space is left beside the smaller one.
    // mosaic: one tall image on the left, two wide ones stacked on the right; one column on phones.
    if (b.mosaic) return `<div class="b-mosaic">${b.mosaic.map((s) => `<img src="${s}" alt="${esc(b.alt || "")}" loading="lazy">`).join("")}</div>`;
    if (b.imgs && b.ratios) return `<div class="b-row eq" style="--cols:${b.ratios.map((r) => `${r}fr`).join(" ")}">${b.imgs.map((s) => `<img src="${s}" alt="${esc(b.alt || "")}" loading="lazy">`).join("")}</div>`;
    if (b.imgs) return `<div class="b-row n${b.imgs.length}">${b.imgs.map((s) => `<img src="${s}" alt="${esc(b.alt || "")}" loading="lazy">`).join("")}</div>`;
    return `<div class="b-text">${b.h ? `<h3>${esc(t(b.h))}</h3>` : ""}<p>${esc(t(b.p))}</p></div>`;
  }

  function renderProject(p) {
    const i = PROJECTS.indexOf(p);
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    const meta = [[UI.year, { sl: p.year, en: p.year }], ...p.meta].filter(([, v]) => t(v));
    $("#project").innerHTML = `
      <article class="case">
        <a class="back" href="#delo">← ${esc(t(UI.back))}</a>
        <header class="case-head">
          <p class="case-type">${esc(t(p.type))}</p>
          <h1>${esc(t(p.title))}</h1>
          <div class="case-intro">
            <p class="lead">${esc(t(p.lead))}</p>
            <dl>${meta.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(t(v))}</dd></div>`).join("")}</dl>
          </div>
        </header>
        ${p.blocks.map(block).join("")}
        <a class="next" href="#${next.slug}">
          <span>${esc(t(UI.next))}</span>
          <strong>${esc(t(next.title))} →</strong>
          <img src="${next.cover}" alt="" loading="lazy">
        </a>
      </article>`;
    document.title = `${t(p.title)} — Lea Jazbinšek`;
  }

  /* ---------- Routing: #slug opens a project, #delo / #o-meni / #kontakt scroll ---------- */

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = PROJECTS.find((x) => x.slug === id);
    $("#home").hidden = !!p;
    $("#project").hidden = !p;
    if (p) {
      renderProject(p);
      window.scrollTo(0, 0);
    } else {
      document.title = "Lea Jazbinšek — portfolio";
      const target = id && document.getElementById(id);
      if (target) target.scrollIntoView();
      else if (!id) window.scrollTo(0, 0);
    }
  }

  function renderAll() {
    renderStatic();
    if (!isHome) return;
    renderFilters();
    renderGrid();
    renderCV();
    if (!$("#project").hidden) {
      const p = PROJECTS.find((x) => x.slug === location.hash.slice(1));
      if (p) renderProject(p);
    }
  }

  /* ---------- Events ---------- */

  $("#lang").addEventListener("click", () => {
    lang = lang === "sl" ? "en" : "sl";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    renderAll();
  });

  if (isHome) $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filter = b.dataset.f;
    renderFilters();
    renderGrid();
  });

  /* ---------- Carousels on project pages ---------- */

  // Index of the photo closest to the middle of the strip.
  function carIndex(track) {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, d = Infinity;
    [...track.children].forEach((im, i) => {
      const x = Math.abs(im.offsetLeft - track.offsetLeft + im.offsetWidth / 2 - mid);
      if (x < d) { d = x; best = i; }
    });
    return best;
  }
  function carStep(car, dir) {
    const track = car.querySelector(".track");
    const imgs = [...track.children];
    const i = carIndex(track);
    const to = imgs[Math.max(0, Math.min(imgs.length - 1, i + dir))];
    track.scrollTo({ left: to.offsetLeft - track.offsetLeft - (track.clientWidth - to.offsetWidth) / 2, behavior: "smooth" });
  }
  // Delegated on the document, so carousels work on every page.
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".car-ctl button");
    if (b) carStep(b.closest(".carousel"), +b.dataset.dir);
  });
  document.addEventListener("keydown", (e) => {
    const car = e.target.closest?.(".carousel");
    if (!car || !/Arrow(Left|Right)/.test(e.key)) return;
    e.preventDefault();
    carStep(car, e.key === "ArrowRight" ? 1 : -1);
  });
  document.addEventListener("scroll", (e) => {
    const track = e.target;
    if (!track.classList?.contains("track")) return;
    track.parentElement.querySelector(".car-count").textContent = `${carIndex(track) + 1} / ${track.children.length}`;
  }, true);

  renderAll();
  if (isHome) {
    window.addEventListener("hashchange", route);
    route();
  }
}

/* Balloon stickers: each hover over the name (or tap, on touch screens) releases the next photo of Lea.
   It inflates, floats like a balloon, and pops after 2 seconds. At most two are out at once. */
(() => {
  const name = document.querySelector(".top .name");
  if (!name) return;
  const pics = ["ogledalo", "pomezik", "regrat", "pivo"].map((n) => `img/o-meni/nalepka-${n}.webp`);
  pics.forEach((src) => { new Image().src = src; });
  let next = 0;
  // At most two balloons per round. A new round starts only once both have popped.
  let inRound = 0, alive = 0;

  const pop = (b) => {
    const img = b.querySelector("img");
    const r = img.getBoundingClientRect();
    const burst = document.createElement("div");
    burst.className = "burst";
    burst.style.left = `${r.left + r.width / 2}px`;
    burst.style.top = `${r.top + r.height / 2}px`;
    burst.innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg"></i>`).join("");
    document.body.appendChild(burst);
    b.classList.add("pop");
    setTimeout(() => { b.remove(); burst.remove(); }, 600);
    alive -= 1;
    if (alive === 0) inRound = 0;
  };

  const release = () => {
    if (inRound >= 2) return;
    const slot = inRound;
    inRound += 1; alive += 1;
    const r = name.getBoundingClientRect();
    const b = document.createElement("div");
    b.className = "balloon";
    // Fan the balloons out along the header so a row of hovers lines them up.
    const step = Math.min(120, window.innerWidth / 5);
    b.style.left = `${Math.min(r.left + 60 + slot * step + (Math.random() * 40 - 20), window.innerWidth - 90)}px`;
    b.style.top = `${r.bottom + 24}px`;
    b.style.setProperty("--tilt", `${(Math.random() * 14 - 7).toFixed(1)}deg`);
    b.innerHTML = `<div class="bob"><img src="${pics[next]}" alt=""></div>`;
    next = (next + 1) % pics.length;
    document.body.appendChild(b);
    setTimeout(() => pop(b), 2000);
  };

  // Mouse: hover releases a balloon. Phone and tablet: a tap on the name does.
  name.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") release(); });
  name.addEventListener("click", (e) => {
    if (matchMedia("(hover: hover)").matches) return;
    if (name.getAttribute("href") === "#") e.preventDefault();
    release();
  });
})();
