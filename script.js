/* Smart Museum - plain HTML/CSS/JS version (no build step, opens from index.html) */
"use strict";

/* ---------- inline icons (lucide-style) ---------- */
const P = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  landmark:
    '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  layers:
    '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  building:
    '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
};
const ic = (n, s = 16, sw = 2) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

/* ---------- data ---------- */
const NAV = [
  ["Home", "home"],
  ["Collections", "landmark"],
  ["About", "info"],
  ["Gallery", "image"],
  ["Contact", "mail"],
];
const ART = [
  [
    "tut-mask",
    "Tutankhamun's Golden Mask",
    "New Kingdom, c. 1323 BC",
    "Treasures",
  ],
  ["khafre-statue", "Statue of Khafre", "Old Kingdom, c. 2570 BC", "Pharaohs"],
  [
    "anubis-statue",
    "Anubis Guardian Statue",
    "New Kingdom, c. 1323 BC",
    "Gods",
  ],
  [
    "narmer-palette",
    "Narmer Palette",
    "Early Dynastic, c. 3100 BC",
    "Pharaohs",
  ],
  [
    "nefertiti-bust",
    "Bust of Nefertiti",
    "Amarna Period, c. 1345 BC",
    "Queens",
  ],
  ["rosetta-stone", "Rosetta Stone", "Ptolemaic, 196 BC", "Treasures"],
  ["hatshepsut-statue", "Statue of Hatshepsut", "New Kingdom", "Queens"],
  ["book-of-dead", "Papyrus of Ani", "New Kingdom", "Gods"],
];
const MUS = [
  ["grand-egyptian-museum", "Grand Egyptian Museum", "Giza"],
  ["egyptian-museum", "The Egyptian Museum", "Cairo"],
  ["nmec", "National Museum of Egyptian Civilization", "Cairo"],
  ["nubia-museum", "Nubia Museum", "Aswan"],
  ["luxor-museum", "Luxor Museum", "Luxor"],
  ["alexandria-museum", "Alexandria National Museum", "Alexandria"],
];
const HOME_CARDS = [
  [
    "tut",
    "Tutankhamun's Treasures",
    "The legendary treasures of the young pharaoh.",
  ],
  [
    "pharaoh",
    "The Great Pharaohs",
    "Explore the lives of Egypt's most powerful rulers.",
  ],
  [
    "anubis",
    "Ancient Egyptian Gods",
    "Discover the divine realm of ancient Egypt.",
  ],
  ["mummy", "Mummies & Sarcophagi", "Uncover the secrets of eternal life."],
];

/* ---------- shared bits ---------- */
const wing = (flip) =>
  `<svg class="wingsvg${flip ? " r" : ""}" viewBox="0 0 130 34" aria-hidden="true"><g fill="#e9b75f">` +
  '<path d="M0 6 Q60 2 128 15 L128 18 Q60 10 0 8Z"/><path d="M10 12 Q64 9 128 18 L128 21 Q64 16 10 14Z"/>' +
  '<path d="M22 18 Q70 16 128 21 L128 24 Q70 22 22 20Z"/><path d="M36 24 Q80 22 128 24 L128 27 Q80 27 36 26Z"/>' +
  '<path d="M52 29 Q90 28 128 27 L128 30 Q90 32 52 31Z"/></g><circle cx="126" cy="17" r="3.2" fill="#ffd98f"/></svg>';

const wtitle = (t, sub) =>
  `<div class="wtitle rv"><h2>${wing()}${t}${wing(1)}</h2>${sub ? `<p><b></b>${sub}<b></b></p>` : ""}</div>`;

const words = (ws, d0, step, gold) =>
  ws
    .map(
      (w, i) =>
        `<span class="w${gold ? " gold" : ""}" style="--d:${(d0 + i * step).toFixed(2)}s">${w}&nbsp;</span>`,
    )
    .join("");

const banner = (kicker, title, sub) => `
  <section class="banner">
    <div class="banner-bg"></div>
    <div class="banner-copy">
      <div class="eyebrow ain">${kicker}</div>
      <h1>${words(title.split(" "), 0.3, 0.1)}</h1>
      <p class="fadein" style="--d:.9s">${sub}</p>
    </div>
  </section>`;

/* ---------- pages ---------- */
function homePage() {
  return `
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-shade"></div>
    <div class="hero-copy">
      <div class="eyebrow ain" style="--d:.2s">ANCIENT EGYPT</div>
      <h1 aria-label="Discover the secrets of Ancient Egypt">
        <span class="l1">${words(["Discover", "The", "Secrets", "of"], 0.5, 0.1)}</span>
        <span class="l2">${words(["Ancient", "Egypt"], 0.9, 0.12, 1)}</span>
      </h1>
      <p class="fadein" style="--d:1.4s">Step into a journey through history, explore timeless artifacts, and experience the glory of the Pharaohs.</p>
      <div class="cta fadein" style="--d:1.6s">
        <button class="primary" data-go="Collections">${ic("landmark", 18)} Explore the Museum ${ic("arrow", 14)}</button>
        <button class="tour" data-go="Gallery"><span class="play">${ic("play", 13)}</span> Watch Tour</button>
      </div>
    </div>
    <div class="mouse"><i></i></div>
    <div class="mouse-label">Scroll Down</div>
  </section>
  <div class="lower">
    <section class="sec">
      ${wtitle("Explore the Collection", "Discover the treasures of ancient Egypt")}
      <div class="carousel">
        <div class="hcards">
          ${HOME_CARDS.map(
            ([k, t, d], i) => `
            <div class="gcard hcard rv" style="--rd:${(i % 4) * 0.12}s" data-go="Collections">
              <div class="himg"><img src="img/c-${k}.png" alt="${t}"/></div>
              <div class="htxt"><h3>${t}</h3><p>${d}</p><span class="more">Learn More ${ic("arrow", 13)}</span></div>
            </div>`,
          ).join("")}
        </div>
      </div>
      <div class="stats">
        ${[
          ["landmark", "8", "Featured Artifacts"],
          ["building", "6", "Museums in Egypt"],
          ["globe", "5", "Core Features"],
        ]
          .map(
            ([n, v, l], i) => `
          <div class="stat rv" style="--rd:${i * 0.12}s;--ry:24px">${ic(n, 38, 1.2)}<div><b>${v}</b><small>${l}</small></div></div>`,
          )
          .join("")}
      </div>
    </section>
    <section class="sec about-teaser">
      ${wtitle("About the Museum", "A bridge between the past and present")}
      <div class="teaser-grid">
        ${[
          [
            "scan",
            "Scan an Artifact",
            "Point your camera at a piece and the guide tells its story.",
          ],
          [
            "star",
            "Top Artifacts",
            "The most important pieces, ranked, with the museum that keeps each one.",
          ],
          [
            "chat",
            "Chatbot Guide",
            "Ask about artifacts and museums and get an answer in seconds.",
          ],
        ]
          .map(
            ([n, t, d], i) => `
          <div class="gcard tile rv" style="--rd:${(i % 4) * 0.12}s;--ry:60px">${ic(n, 30, 1.3)}<h3>${t}</h3><p>${d}</p></div>`,
          )
          .join("")}
      </div>
      <div class="sphinx" aria-hidden="true"></div>
    </section>
  </div>`;
}

function collectionsPage() {
  const cats = ["All", "Pharaohs", "Gods", "Treasures", "Queens"];
  const cards = (cat) =>
    ART.filter((a) => cat === "All" || a[3] === cat)
      .map(
        (a, i) => `
    <div class="apop"><div class="gcard acard" style="--rd:${(i % 4) * 0.12}s">
      <div class="aimg"><img src="img/${a[0]}.jpg" alt="${a[1]}"/></div>
      <span class="tag">${a[3]}</span><h3>${a[1]}</h3><p>${a[2]}</p><span class="more">Learn More ${ic("arrow", 13)}</span>
    </div></div>`,
      )
      .join("");
  return `
  ${banner("THE COLLECTION", "Treasures of Ancient Egypt", "Eight masterpieces, from golden masks to the stone that unlocked hieroglyphs.")}
  <section class="sec">
    <div class="filters" id="filters">${cats
      .map(
        (c, i) => `
      <button data-cat="${c}" class="${i === 0 ? "on" : ""}">${i === 0 ? '<i class="pill"></i>' : ""}<span>${c}</span></button>`,
      )
      .join("")}
    </div>
    ${wtitle("Featured Collection", "The piece the whole world knows")}
    <div class="feature rv" style="--ry:50px">
      <div class="fimg"><img src="img/tut-mask.jpg" alt="Tutankhamun's mask"/></div>
      <div class="ftxt"><div class="eyebrow">NEW KINGDOM . C. 1323 BC</div><h3>Tutankhamun's Golden Mask</h3>
        <p>Found on the young king's mummy in his tomb in the Valley of the Kings. Today it is displayed at the Grand Egyptian Museum in Giza.</p>
        <button class="primary sm">View Details ${ic("arrow", 14)}</button></div>
    </div>
    <div id="browse-title">${wtitle("Browse Artifacts", "All artifacts")}</div>
    <div class="agrid" id="agrid">${cards("All")}</div>
  </section>`;
}

function aboutPage() {
  return `
  ${banner("ABOUT THE MUSEUM", "A Bridge Between Past and Present", "Smart Museum AI is an intelligent guide that brings Egypt's museums to life.")}
  <section class="sec">
    <div class="split">
      <div class="rv rx" style="--ry:-40px">
        <h3 class="h3g">Your personal AI museum guide</h3>
        <p class="lead">Point your camera at an artifact, hear its story, find which museum keeps it, and ask the chatbot anything. Built as a computer science graduation project.</p>
        <ul class="ticks">${["Scan an artifact with the camera", "Ranked top artifacts with their museums", "Six major museums across Egypt", "A chatbot that knows the collection", "A map of Egypt with museum pins"].map((t) => `<li>${ic("star", 14)}${t}</li>`).join("")}</ul>
      </div>
      <div class="simg rv rx" style="--ry:40px"><img src="img/grand-egyptian-museum.jpg" alt="Grand Egyptian Museum"/></div>
    </div>
    ${wtitle("Our Museums", "Where to see them in Egypt")}
    <div class="mgrid">${MUS.map(
      ([id, n, c], i) => `
      <div class="gcard mcard rv" style="--rd:${(i % 4) * 0.12}s;--ry:60px"><div class="mimg"><img src="img/${id}.jpg" alt="${n}"/></div><h3>${n}</h3><p>${c}</p></div>`,
    ).join("")}
    </div>
  </section>`;
}

function galleryPage() {
  const all = [
    ...ART.map((a) => [a[0], a[1]]),
    ...MUS.map((m) => [m[0], m[1]]),
  ];
  return `
  ${banner("THE GALLERY", "Egypt Through the Lens", "Artifacts and museums. Tap any photo to enlarge it.")}
  <section class="sec">
    <div class="masonry">${all
      .map(
        ([id, n], i) => `
      <figure class="rv" style="--rd:${(i % 3) * 0.1}s" data-lb="${id}" data-cap="${n}">
        <img src="img/${id}.jpg" alt="${n}" loading="lazy"/><figcaption>${n}</figcaption></figure>`,
      )
      .join("")}
    </div>
  </section>`;
}

function contactPage() {
  return `
  ${banner("CONTACT", "Plan Your Visit", "Send a question about the project or the museums.")}
  <section class="sec">
    <div class="contact">
      <form class="form rv" id="cform">
        <label>Your name<input placeholder="Full name"/></label>
        <label>Email<input type="email" placeholder="you@example.com"/></label>
        <label>Message<textarea rows="5" placeholder="How can we help?"></textarea></label>
        <button class="primary" id="csend" type="submit">Send Message ${ic("send", 15)}</button>
        <small>Demo form: nothing is sent until a backend is connected.</small>
      </form>
      <div class="cinfo">
        ${[
          [
            "building",
            "6 museums",
            "Across Cairo, Giza, Aswan, Luxor and Alexandria.",
          ],
          [
            "chat",
            "Chatbot Guide",
            "Ask the guide inside the app for instant answers.",
          ],
          [
            "layers",
            "Graduation project",
            "Smart Museum AI, Computer Science 2026-2027.",
          ],
        ]
          .map(
            ([n, t, d], i) => `
          <div class="gcard tile row rv" style="--rd:${(i % 4) * 0.12}s;--ry:60px">${ic(n, 28, 1.3)}<div><h3>${t}</h3><p>${d}</p></div></div>`,
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

const PAGES = {
  Home: homePage,
  Collections: collectionsPage,
  About: aboutPage,
  Gallery: galleryPage,
  Contact: contactPage,
};

/* ---------- behavior ---------- */
const main = document.getElementById("main");
const nav = document.getElementById("nav");
const header = document.getElementById("header");
const bar = document.getElementById("progress");
let page = location.hash.slice(1) || "Home";
let revealObs = null;

function renderNav() {
  nav.innerHTML = NAV.map(
    ([n, i]) =>
      `<button data-go="${n}" class="${page === n ? "on" : ""}">${page === n ? '<i class="pill"></i>' : ""}<span>${ic(i)}${n}</span></button>`,
  ).join("");
  document.getElementById("visit").innerHTML =
    `${ic("landmark")} Visit Museum ${ic("arrow", 14)}`;
}

function setupReveal() {
  if (revealObs) revealObs.disconnect();
  revealObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObs.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -40px 0px" },
  );
  main.querySelectorAll(".rv").forEach((el) => revealObs.observe(el));
}

function setupTilt() {
  main.querySelectorAll(".gcard").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--gx", x * 100 + "%");
      c.style.setProperty("--gy", y * 100 + "%");
      c.style.transform = `translateY(-8px) rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 9).toFixed(2)}deg)`;
    });
    c.addEventListener("mouseleave", () => {
      c.style.transform = "";
    });
  });
}

function setupPage() {
  setupReveal();
  setupTilt();
  const f = document.getElementById("filters");
  if (f)
    f.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const cat = b.dataset.cat;
      f.querySelectorAll("button").forEach((x) => {
        const on = x === b;
        x.classList.toggle("on", on);
        x.querySelector(".pill")?.remove();
        if (on) x.insertAdjacentHTML("afterbegin", '<i class="pill"></i>');
      });
      document.getElementById("agrid").innerHTML = ART.filter(
        (a) => cat === "All" || a[3] === cat,
      )
        .map(
          (a, i) => `
      <div class="apop"><div class="gcard acard">
        <div class="aimg"><img src="img/${a[0]}.jpg" alt="${a[1]}"/></div>
        <span class="tag">${a[3]}</span><h3>${a[1]}</h3><p>${a[2]}</p><span class="more">Learn More ${ic("arrow", 13)}</span>
      </div></div>`,
        )
        .join("");
      document.getElementById("browse-title").innerHTML = wtitle(
        "Browse Artifacts",
        cat === "All" ? "All artifacts" : cat,
      );
      document
        .getElementById("browse-title")
        .firstElementChild.classList.add("in");
      setupTilt();
    });
  main.querySelectorAll("[data-lb]").forEach((fig) =>
    fig.addEventListener("click", () => {
      const lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = `<img src="img/${fig.dataset.lb}.jpg" alt="${fig.dataset.cap}"/><button aria-label="Close">${ic("x", 24)}</button><div class="cap">${fig.dataset.cap}</div>`;
      document.body.appendChild(lb);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => lb.classList.add("show")),
      );
      lb.addEventListener("click", () => {
        lb.classList.remove("show");
        setTimeout(() => lb.remove(), 320);
      });
    }),
  );
  const form = document.getElementById("cform");
  if (form)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("csend").textContent = "Message ready (demo)";
    });
}

function render(first) {
  renderNav();
  const paint = () => {
    main.innerHTML = (PAGES[page] || homePage)();
    setupPage();
    main.classList.remove("swap");
  };
  if (first) paint();
  else {
    main.classList.add("swap");
    setTimeout(paint, 180);
  }
}

function go(p) {
  if (!PAGES[p]) p = "Home";
  if (p === page) return;
  page = p;
  location.hash = p;
  render(false);
  window.scrollTo({
    top: 0,
    behavior: "instant" in window ? "instant" : "auto",
  });
}

document.body.addEventListener("click", (e) => {
  const t = e.target.closest("[data-go]");
  if (t) go(t.dataset.go);
});
document.getElementById("logo").addEventListener("click", () => go("Home"));
document.getElementById("visit").addEventListener("click", () => go("Contact"));
window.addEventListener("hashchange", () => {
  const p = location.hash.slice(1) || "Home";
  if (p !== page) {
    page = p;
    render(false);
    window.scrollTo(0, 0);
  }
});

window.addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    header.classList.toggle("solid", h.scrollTop > 40);
  },
  { passive: true },
);

render(true);

/* ================================================================
   SCAN PAGE (added later) - part 1: icon, nav entry, info, AI plug-in
   ================================================================ */
P.volume =
  '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
NAV.splice(1, 0, ["Scan", "scan"]);

/* Extra info the Scan page shows for each artifact: [english text, arabic name, arabic text] */
const SCAN_INFO = {
  "tut-mask": [
    "The gold funerary mask of the young pharaoh, found on his mummy in the Valley of the Kings in 1922. Today it is displayed at the Grand Egyptian Museum in Giza.",
    "قناع توت عنخ آمون الذهبي",
    "القناع الجنائزي الذهبي للفرعون الصغير، وُجد على موميائه في وادي الملوك عام 1922. يُعرض اليوم في المتحف المصري الكبير بالجيزة.",
  ],
  "khafre-statue": [
    "A diorite statue of King Khafre, builder of the second pyramid of Giza, with the falcon god Horus behind his head. Egyptian Museum, Cairo.",
    "تمثال الملك خفرع",
    "تمثال من حجر الديوريت للملك خفرع، باني الهرم الثاني في الجيزة، وخلف رأسه الصقر حورس. المتحف المصري بالقاهرة.",
  ],
  "anubis-statue": [
    "A guardian statue of Anubis, god of mummification, watching over the treasures of Tutankhamun's tomb. Grand Egyptian Museum, Giza.",
    "تمثال أنوبيس الحارس",
    "تمثال حارس للإله أنوبيس، إله التحنيط، يحرس كنوز مقبرة توت عنخ آمون. المتحف المصري الكبير بالجيزة.",
  ],
  "narmer-palette": [
    "The ceremonial palette of King Narmer, recording the unification of Upper and Lower Egypt around 3100 BC. Egyptian Museum, Cairo.",
    "لوحة الملك نعرمر",
    "اللوحة الاحتفالية للملك نعرمر، وتوثّق توحيد مصر العليا والسفلى حوالي 3100 قبل الميلاد. المتحف المصري بالقاهرة.",
  ],
  "nefertiti-bust": [
    "The painted limestone bust of Queen Nefertiti, the masterpiece of the sculptor Thutmose in the Amarna period.",
    "التمثال النصفي لنفرتيتي",
    "تمثال نصفي من الحجر الجيري الملون للملكة نفرتيتي، تحفة النحات تحتمس في عصر العمارنة.",
  ],
  "rosetta-stone": [
    "The granodiorite stele whose triple inscription allowed Champollion to unlock hieroglyphs in 1822. British Museum, London.",
    "حجر رشيد",
    "لوح من الجرانوديوريت ساعدت كتابته الثلاثية شامبليون على فك رموز الهيروغليفية عام 1822. المتحف البريطاني في لندن.",
  ],
  "hatshepsut-statue": [
    "A statue of Hatshepsut, the queen who ruled Egypt as pharaoh, shown wearing the royal nemes headdress.",
    "تمثال حتشبسوت",
    "تمثال للملكة حتشبسوت التي حكمت مصر كفرعون، وتظهر بالغطاء الملكي النمس.",
  ],
  "book-of-dead": [
    "The Papyrus of Ani, an illustrated Book of the Dead that guided the soul through the judgment of the afterlife. British Museum, London.",
    "بردية آني، كتاب الموتى",
    "بردية آني، كتاب موتى مزخرف كان يرشد الروح أثناء محكمة العالم الآخر. المتحف البريطاني في لندن.",
  ],
};

/* =============== AI MODEL PLUG-IN POINT ===============
   DEMO for now: there is no AI model connected, so this function
   ignores the photo and picks one of the 8 known artifacts at random.
   When the team's AI model is ready, replace ONLY the body of this
   function: send imageBlob to the model and return the id of the
   matched artifact (one of the ids in ART). Nothing else changes. */
async function recognizeArtifact(imageBlob) {
  return ART[Math.floor(Math.random() * ART.length)][0];
}

/* Reads text out loud using the browser's built-in voices (no server, no key) */
function speak(text, lang) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  speechSynthesis.speak(u);
}
/* ================================================================
   SCAN PAGE - part 2: page layout + camera/upload logic
   ================================================================ */
function scanPage() {
  return `
  ${banner("ARTIFACT SCANNER", "Scan an Artifact", "Point the camera at a piece, or upload a photo, and the guide tells its story.")}
  <section class="sec">
    <div class="scanwrap">
      <div class="gcard scanbox rv" style="--ry:50px">
        <div class="viewfinder">
          <div class="vf-empty" id="vfEmpty">${ic("scan", 46, 1.2)}<p>Open the camera or upload a photo of an artifact</p></div>
          <video id="cam" playsinline muted style="display:none"></video>
          <img id="shot" style="display:none" alt="scanned artifact photo"/>
          <div class="scanline" id="scanline" style="display:none"></div>
          <i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>
        </div>
        <div class="scanbtns">
          <button class="primary sm" id="btnCam">${ic("scan", 15)} Open Camera</button>
          <button class="primary sm ghost" id="btnCap" style="display:none">${ic("image", 15)} Capture</button>
          <label class="primary sm ghost" for="scanFile">${ic("image", 15)} Upload a Photo</label>
          <input type="file" id="scanFile" accept="image/*" hidden/>
        </div>
        <div class="scanmsg" id="scanmsg"></div>
        <small class="scan-note">Demo: recognition is simulated until the team's AI model is connected.</small>
      </div>
      <div id="scanresult"></div>
    </div>
  </section>`;
}

let scanStream = null;
function stopScanCamera() {
  if (scanStream) {
    scanStream.getTracks().forEach((t) => t.stop());
    scanStream = null;
  }
}

function setupScan() {
  const video = document.getElementById("cam"),
    shot = document.getElementById("shot"),
    empty = document.getElementById("vfEmpty"),
    line = document.getElementById("scanline"),
    msg = document.getElementById("scanmsg"),
    btnCam = document.getElementById("btnCam"),
    btnCap = document.getElementById("btnCap"),
    file = document.getElementById("scanFile"),
    result = document.getElementById("scanresult");
  const say = (t) => {
    msg.textContent = t;
  };

  btnCam.addEventListener("click", async () => {
    say("");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      say(
        "Camera is not supported in this browser. Use Upload a Photo instead.",
      );
      return;
    }
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      video.srcObject = scanStream;
      await video.play();
      video.style.display = "block";
      shot.style.display = "none";
      empty.style.display = "none";
      btnCap.style.display = "inline-flex";
      btnCam.style.display = "none";
    } catch (e) {
      stopScanCamera();
      say(
        "Camera is not available (permission denied or no camera). Use Upload a Photo instead.",
      );
    }
  });

  btnCap.addEventListener("click", () => {
    const c = document.createElement("canvas");
    c.width = video.videoWidth || 640;
    c.height = video.videoHeight || 480;
    c.getContext("2d").drawImage(video, 0, 0);
    c.toBlob(
      (b) => {
        if (b) analyze(b);
      },
      "image/jpeg",
      0.92,
    );
  });

  file.addEventListener("change", () => {
    if (file.files[0]) analyze(file.files[0]);
    file.value = "";
  });

  async function analyze(blob) {
    stopScanCamera();
    shot.src = URL.createObjectURL(blob);
    shot.style.display = "block";
    video.style.display = "none";
    empty.style.display = "none";
    btnCap.style.display = "none";
    btnCam.style.display = "inline-flex";
    result.innerHTML = "";
    line.style.display = "block";
    say("Analyzing...");
    const id = await recognizeArtifact(blob);
    await new Promise((r) => setTimeout(r, 1800));
    line.style.display = "none";
    say("");
    showResult(id);
  }

  function showResult(id) {
    const a = ART.find((x) => x[0] === id);
    const info = SCAN_INFO[id];
    result.innerHTML = `
      <div class="feature apop" style="margin-bottom:0">
        <div class="fimg"><img src="img/${a[0]}.jpg" alt="${a[1]}"/></div>
        <div class="ftxt">
          <div class="eyebrow">RECOGNIZED (DEMO)</div>
          <h3>${a[1]}</h3>
          <p><span class="tag">${a[3]}</span> <span style="color:#bfae8d;font-size:.84rem">${a[2]}</span></p>
          <p>${info[0]}</p>
          <div class="aud">
            <button class="primary sm" id="auAr">${ic("volume", 15)} استمع بالعربية</button>
            <button class="primary sm ghost" id="auEn">${ic("volume", 15)} Listen in English</button>
          </div>
          <button class="tour" id="btnAgain"><span class="play">${ic("scan", 13)}</span> Scan another</button>
        </div>
      </div>`;
    document
      .getElementById("auAr")
      .addEventListener("click", () =>
        speak(info[1] + ". " + info[2], "ar-EG"),
      );
    document
      .getElementById("auEn")
      .addEventListener("click", () => speak(a[1] + ". " + info[0], "en-US"));
    document.getElementById("btnAgain").addEventListener("click", () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      result.innerHTML = "";
      shot.style.display = "none";
      empty.style.display = "grid";
    });
  }
}

/* Hook the Scan page into the existing navigation */
PAGES.Scan = scanPage;
const _setupPageBase = setupPage;
setupPage = function () {
  stopScanCamera();
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  _setupPageBase();
  if (page === "Scan") setupScan();
};
renderNav();
if (page === "Scan") render(false);
/* ===== Font Awesome icons in the header (added later) ===== */
const FA_NAV = {
  Home: "fa-house",
  Scan: "fa-camera",
  Collections: "fa-landmark",
  About: "fa-circle-info",
  Gallery: "fa-image",
  Contact: "fa-envelope",
};
renderNav = function () {
  nav.innerHTML = NAV.map(
    ([n]) =>
      `<button data-go="${n}" class="${page === n ? "on" : ""}">${page === n ? '<i class="pill"></i>' : ""}<span><i class="fa-solid ${FA_NAV[n]}"></i>${n}</span></button>`,
  ).join("");
  document.getElementById("visit").innerHTML =
    `<i class="fa-solid fa-landmark"></i> Visit Museum <i class="fa-solid fa-arrow-right"></i>`;
};
renderNav();
/* ===== Fix: About tiles on Home are clickable (added later) ===== */
document.body.addEventListener("click", (e) => {
  const t = e.target.closest(".teaser-grid .tile");
  if (!t) return;
  const n = t.querySelector("h3").textContent;
  if (n === "Scan an Artifact") go("Scan");
  else if (n === "Top Artifacts") go("Top");
  else if (n === "Chatbot Guide") {
    const f = document.querySelector(".smb-fab"),
      b = document.querySelector(".smb-box");
    if (f && b && !b.classList.contains("open")) f.click();
  }
});

/* ================= Chatbot ================= */
/* Smart Museum chatbot - fully offline, no API, no key.
   Answers come from the site's own data (ART, SCAN_INFO, MUS in script.js) plus the facts below. */
(function () {
  const MUSEUM_FACTS = {
    "grand-egyptian-museum": [
      "Giza",
      "Next to the Giza pyramids. It is the largest archaeological museum for a single civilization and shows the full Tutankhamun collection.",
      "بجوار أهرامات الجيزة، أكبر متحف أثري لحضارة واحدة، وفيه مجموعة توت عنخ آمون كاملة.",
    ],
    "egyptian-museum": [
      "Cairo",
      "In Tahrir Square, Cairo. Opened in 1902 and holds tens of thousands of pharaonic objects.",
      "في ميدان التحرير بالقاهرة، افتُتح عام 1902 ويضم آلاف القطع الفرعونية.",
    ],
    nmec: [
      "Cairo",
      "In Fustat, Cairo. It tells the story of Egyptian civilization through the ages and displays royal mummies.",
      "في الفسطاط بالقاهرة، يحكي قصة الحضارة المصرية عبر العصور ويعرض المومياوات الملكية.",
    ],
    "nubia-museum": [
      "Aswan",
      "In Aswan. It shows the history and culture of Nubia, from prehistory to the Islamic era.",
      "في أسوان، يعرض تاريخ وثقافة النوبة من عصور ما قبل التاريخ حتى العصر الإسلامي.",
    ],
    "luxor-museum": [
      "Luxor",
      "In Luxor, on the Nile corniche. It shows selected masterpieces from Theban temples and tombs.",
      "في الأقصر على كورنيش النيل، يعرض تحفاً مختارة من معابد ومقابر طيبة.",
    ],
    "alexandria-museum": [
      "Alexandria",
      "In Alexandria, inside a restored palace. It tells the story of the city across the ages.",
      "في الإسكندرية داخل قصر مُرمم، يحكي تاريخ المدينة عبر العصور.",
    ],
  };
  const ART_KEYS = {
    "tut-mask": [
      "tut",
      "tutankhamun",
      "tutankhamen",
      "golden mask",
      "mask",
      "توت",
      "قناع",
    ],
    "khafre-statue": ["khafre", "khafra", "خفرع"],
    "anubis-statue": ["anubis", "انوبيس"],
    "narmer-palette": ["narmer", "palette", "نعرمر"],
    "nefertiti-bust": ["nefertiti", "نفرتيتي", "نفرتيتى"],
    "rosetta-stone": ["rosetta", "رشيد"],
    "hatshepsut-statue": ["hatshepsut", "حتشبسوت"],
    "book-of-dead": [
      "papyrus",
      "ani",
      "book of the dead",
      "book of dead",
      "بردية",
      "بردي",
      "موتي",
    ],
  };
  const MUS_KEYS = {
    "grand-egyptian-museum": [
      "grand egyptian museum",
      "grand egyptian",
      "gem",
      "المتحف المصري الكبير",
      "المصري الكبير",
      "الكبير",
    ],
    "egyptian-museum": [
      "egyptian museum",
      "tahrir",
      "التحرير",
      "المتحف المصري",
    ],
    nmec: [
      "nmec",
      "civilization",
      "civilisation",
      "fustat",
      "الحضاره",
      "الفسطاط",
    ],
    "nubia-museum": ["nubia", "aswan", "نوبه", "اسوان"],
    "luxor-museum": ["luxor", "الاقصر"],
    "alexandria-museum": ["alexandria", "alex", "الاسكندريه"],
  };
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[^a-z0-9\u0600-\u06FF ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const isAr = (s) => /[\u0600-\u06FF]/.test(s);
  const best = (q, table) => {
    let id = null,
      len = 0;
    for (const k in table)
      for (const w of table[k]) {
        const nw = norm(w);
        if (
          nw.length > len &&
          (" " + q + " ").includes(nw.length <= 3 ? " " + nw + " " : nw)
        ) {
          id = k;
          len = nw.length;
        }
      }
    return id;
  };
  const has = (q, words) => words.some((w) => q.includes(norm(w)));
  const artName = (id) => ART.find((a) => a[0] === id);
  const musName = (id) => MUS.find((m) => m[0] === id);

  function artAnswer(id, ar) {
    const a = artName(id),
      info = SCAN_INFO[id];
    return ar ? `${info[1]}: ${info[2]}` : `${a[1]} (${a[2]}). ${info[0]}`;
  }
  function musAnswer(id, ar) {
    const m = musName(id),
      f = MUSEUM_FACTS[id];
    return ar ? `${m[1]} - ${f[0]}. ${f[2]}` : `${m[1]}, ${f[0]}. ${f[1]}`;
  }
  function reply(text) {
    const ar = isAr(text),
      q = norm(text);
    const aid = best(q, ART_KEYS),
      mid = best(q, MUS_KEYS);
    if (!q) return ar ? "اكتب سؤالك." : "Type your question.";
    if (
      has(q, [
        "hello",
        "hi",
        "hey",
        "السلام",
        "مرحبا",
        "اهلا",
        "هاي",
        "ازيك",
        "صباح",
        "مساء",
      ]) &&
      !aid &&
      !mid
    )
      return ar
        ? "أهلاً بيك في Smart Museum! اسألني عن القطع الأثرية أو المتاحف المصرية."
        : "Welcome to Smart Museum! Ask me about the artifacts or the museums of Egypt.";
    if (
      has(q, ["how many", "كام", "عدد"]) &&
      has(q, ["museum", "متحف", "متاحف"])
    )
      return ar
        ? `الموقع فيه ${MUS.length} متاحف كبرى في مصر.`
        : `The site covers ${MUS.length} major museums in Egypt.`;
    if (
      has(q, ["list", "all", "show", "اعرض", "كل", "قائمه", "ايه هي", "ايه"]) &&
      has(q, [
        "artifact",
        "artifacts",
        "pieces",
        "collection",
        "قطع",
        "اثار",
        "اثريه",
      ]) &&
      !aid
    )
      return ar
        ? "القطع: " + ART.map((a) => SCAN_INFO[a[0]][1]).join("، ")
        : "Artifacts: " + ART.map((a) => a[1]).join(", ");
    if (has(q, ["museums", "المتاحف", "متاحف"]) && !mid && !aid)
      return ar
        ? "المتاحف: " +
            MUS.map((m) => m[1] + " (" + MUSEUM_FACTS[m[0]][0] + ")").join("، ")
        : "Museums: " + MUS.map((m) => m[1] + " (" + m[2] + ")").join(", ");
    if (aid && mid && has(q, ["where", "فين", "اين"]))
      return artAnswer(aid, ar);
    if (aid) return artAnswer(aid, ar);
    if (mid) return musAnswer(mid, ar);
    if (has(q, ["where", "which museum", "فين", "اين", "اي متحف", "ايه متحف"]))
      return ar
        ? "اسألني باسم القطعة، مثلاً: فين قناع توت عنخ آمون؟"
        : "Ask with the artifact name, for example: where is the Rosetta Stone?";
    if (
      has(q, [
        "ticket",
        "price",
        "hours",
        "open",
        "تذكره",
        "تذاكر",
        "سعر",
        "مواعيد",
        "ساعات",
      ])
    )
      return ar
        ? "معنديش بيانات مواعيد أو أسعار، لأن الموقع شغال بدون إنترنت. راجع الموقع الرسمي للمتحف."
        : "I have no ticket or opening-hours data because this site works offline. Please check the museum's official website.";
    if (has(q, ["help", "what can", "مساعده", "تعمل", "ساعدني"]))
      return ar
        ? "أقدر أحكيلك عن 8 قطع أثرية و6 متاحف في مصر. جرّب: ايه هو حجر رشيد؟"
        : "I can tell you about 8 artifacts and 6 museums in Egypt. Try: what is the Rosetta Stone?";
    return ar
      ? "معرفتش سؤالك. اسألني عن قطعة (مثلاً نفرتيتي) أو متحف (مثلاً المتحف المصري)."
      : "I did not get that. Ask about an artifact (for example Nefertiti) or a museum (for example Luxor Museum).";
  }

  const css = `
  .smb-fab{position:fixed;right:22px;bottom:22px;z-index:9999;width:58px;height:58px;border-radius:50%;border:1px solid #f2c36a;background:#120c06;color:#f2c36a;font-size:24px;cursor:pointer;box-shadow:0 0 22px rgba(242,166,59,.45)}
  .smb-box{position:fixed;right:22px;bottom:92px;z-index:9999;width:340px;max-width:calc(100vw - 30px);height:460px;max-height:calc(100vh - 120px);display:none;flex-direction:column;background:linear-gradient(160deg,#1c130a,#0b0806);border:1px solid rgba(242,195,106,.7);border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.7);overflow:hidden;font-family:inherit}
  .smb-box.open{display:flex}
  .smb-head{padding:12px 16px;color:#f2c36a;font-weight:600;letter-spacing:.04em;border-bottom:1px solid rgba(242,195,106,.3)}
  .smb-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
  .smb-m{max-width:86%;padding:8px 12px;border-radius:12px;font-size:.88rem;line-height:1.45;color:#f3e6c8}
  .smb-m.bot{align-self:flex-start;background:rgba(242,166,59,.12);border:1px solid rgba(242,195,106,.25)}
  .smb-m.me{align-self:flex-end;background:#f2a63b;color:#1a1008}
  .smb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}
  .smb-chips button{background:none;border:1px solid rgba(242,195,106,.5);color:#f2c36a;border-radius:14px;padding:3px 10px;font-size:.75rem;cursor:pointer}
  .smb-form{display:flex;gap:6px;padding:10px;border-top:1px solid rgba(242,195,106,.3)}
  .smb-form input{flex:1;min-width:0;background:#0b0806;border:1px solid rgba(242,195,106,.4);color:#f3e6c8;border-radius:10px;padding:8px 10px}
  .smb-form button{background:#f2a63b;border:0;color:#1a1008;border-radius:10px;padding:0 14px;font-weight:600;cursor:pointer}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const fab = document.createElement("button");
  fab.className = "smb-fab";
  fab.title = "Chat";
  fab.innerHTML =
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f2c36a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  const box = document.createElement("div");
  box.className = "smb-box";
  box.innerHTML = `<div class="smb-head">Smart Museum Guide</div><div class="smb-msgs"></div><div class="smb-chips"></div><form class="smb-form"><input placeholder="Ask / اسأل..." autocomplete="off"/><button>Send</button></form>`;
  document.body.append(fab, box);
  const msgs = box.querySelector(".smb-msgs"),
    input = box.querySelector("input"),
    chips = box.querySelector(".smb-chips");
  const add = (t, who) => {
    const d = document.createElement("div");
    d.className = "smb-m " + who;
    d.dir = "auto";
    d.textContent = t;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  };
  const ask = (t) => {
    add(t, "me");
    setTimeout(() => add(reply(t), "bot"), 250);
  };
  [
    "What is the Rosetta Stone?",
    "Where is Nefertiti?",
    "List the museums",
    "فين قناع توت عنخ آمون؟",
    "ايه هو المتحف المصري؟",
  ].forEach((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = t;
    b.onclick = () => ask(t);
    chips.appendChild(b);
  });
  add(
    "Hi! I am the Smart Museum guide. Ask me about the artifacts or museums of Egypt. / اسألني بالعربي أو بالإنجليزي.",
    "bot",
  );
  fab.onclick = () => {
    box.classList.toggle("open");
    if (box.classList.contains("open")) input.focus();
  };
  box.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const t = input.value.trim();
    if (t) {
      ask(t);
      input.value = "";
    }
  };
})();

/* ================= Map ================= */
/* Smart Museum - Map page (offline: the map is drawn with SVG, no tiles, no API) */
(function () {
  const W = 780,
    H = 750;
  const X = (lon) => ((lon - 24.5) * 62.3).toFixed(1);
  const Y = (lat) => ((32.6 - lat) * 70).toFixed(1);
  const path = (pts) =>
    pts.map((p, i) => (i ? "L" : "M") + X(p[0]) + " " + Y(p[1])).join(" ");
  const EGYPT = [
    [25.0, 31.6],
    [27.2, 31.35],
    [29.9, 31.2],
    [30.4, 31.5],
    [31.8, 31.5],
    [32.3, 31.3],
    [34.25, 31.3],
    [34.9, 29.5],
    [34.25, 27.75],
    [33.6, 28.4],
    [32.6, 29.9],
    [32.65, 29.1],
    [33.1, 28.35],
    [33.8, 27.25],
    [33.9, 26.75],
    [34.9, 25.05],
    [35.5, 23.9],
    [36.9, 22.0],
    [25.0, 22.0],
  ];
  const NILE = [
    [32.9, 23.0],
    [32.9, 24.1],
    [32.65, 25.7],
    [32.7, 26.15],
    [31.2, 27.2],
    [30.75, 28.1],
    [31.2, 29.9],
  ];
  const DELTA1 = [
      [31.2, 29.9],
      [31.2, 30.2],
      [30.4, 31.5],
    ],
    DELTA2 = [
      [31.2, 30.2],
      [31.8, 31.5],
    ];
  /* id, name, city, lon, lat, dx, dy (small offsets so the 3 Cairo/Giza pins do not overlap), arabic note, english note */
  const MAPMUS = [
    [
      "grand-egyptian-museum",
      "Grand Egyptian Museum",
      "Giza",
      31.118,
      29.995,
      -26,
      6,
      "بجوار أهرامات الجيزة، فيه مجموعة توت عنخ آمون كاملة.",
      "Next to the Giza pyramids. Home of the full Tutankhamun collection.",
    ],
    [
      "egyptian-museum",
      "The Egyptian Museum",
      "Cairo",
      31.234,
      30.048,
      0,
      -22,
      "في ميدان التحرير، افتُتح عام 1902.",
      "In Tahrir Square, opened in 1902.",
    ],
    [
      "nmec",
      "National Museum of Egyptian Civilization",
      "Cairo",
      31.262,
      30.008,
      26,
      12,
      "في الفسطاط، يعرض المومياوات الملكية.",
      "In Fustat. Displays royal mummies.",
    ],
    [
      "alexandria-museum",
      "Alexandria National Museum",
      "Alexandria",
      29.9,
      31.195,
      0,
      0,
      "داخل قصر مُرمم في الإسكندرية.",
      "Inside a restored palace in Alexandria.",
    ],
    [
      "luxor-museum",
      "Luxor Museum",
      "Luxor",
      32.64,
      25.699,
      0,
      0,
      "على كورنيش النيل بالأقصر.",
      "On the Nile corniche in Luxor.",
    ],
    [
      "nubia-museum",
      "Nubia Museum",
      "Aswan",
      32.891,
      24.087,
      0,
      0,
      "في أسوان، يعرض تاريخ النوبة.",
      "In Aswan. The history of Nubia.",
    ],
  ];
  const css = `
  .mapwrap{display:grid;grid-template-columns:1.25fr 1fr;gap:26px;max-width:1180px;margin:0 auto}
  .mapbox{padding:14px;position:relative}
  .mapbox svg{width:100%;height:auto;display:block}
  .eg-land{fill:rgba(242,166,59,.10);stroke:#f2c36a;stroke-width:1.6;stroke-linejoin:round}
  .eg-river{fill:none;stroke:#e8b24a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.8}
  .eg-sea{fill:#8a7a58;font-size:13px;letter-spacing:.3em;font-style:italic}
  .eg-pin{cursor:pointer}
  .eg-pin circle.dot{fill:#f2a63b;stroke:#1a1008;stroke-width:2}
  .eg-pin circle.halo{fill:rgba(242,166,59,.35);animation:egpulse 2s infinite;transform-box:fill-box;transform-origin:center}
  .eg-pin.on circle.dot{fill:#fff1cf}
  .eg-pin text{fill:#ffd27a;font-size:13px;paint-order:stroke;stroke:#0b0806;stroke-width:3px}
  .eg-lead{stroke:#f2c36a;stroke-width:1;opacity:.7}
  @keyframes egpulse{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.2);opacity:0}}
  .mapside{display:flex;flex-direction:column;gap:14px}
  .maplist{display:flex;flex-direction:column;gap:8px}
  .maplist button{text-align:left;padding:10px 14px;border-radius:12px;border:1px solid rgba(242,195,106,.35);background:rgba(15,10,5,.6);color:#f3e6c8;font-size:.9rem;cursor:pointer;display:flex;justify-content:space-between;gap:10px}
  .maplist button small{color:#bfae8d}
  .maplist button.on,.maplist button:hover{border-color:#ffd27a;box-shadow:0 0 18px rgba(242,166,59,.3)}
  .mapinfo{padding:12px 12px 18px}
  .mapinfo img{width:100%;height:170px;object-fit:cover;border-radius:10px;margin-bottom:12px;display:block}
  .mapinfo h3{font-family:var(--serif);color:#fff1cf;font-size:1.05rem;margin-bottom:4px}
  .mapinfo p{color:#bfae8d;font-size:.88rem;line-height:1.5;margin:4px 0}
  .mapnote{color:#8a7a58;font-size:.76rem;text-align:center;margin-top:8px}
  @media(max-width:900px){.mapwrap{grid-template-columns:1fr}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function mapPage() {
    const pins = MAPMUS.map((m, i) => {
      const x = +X(m[3]) + m[5],
        y = +Y(m[4]) + m[6],
        px = X(m[3]),
        py = Y(m[4]);
      const lead =
        m[5] || m[6]
          ? `<line class="eg-lead" x1="${px}" y1="${py}" x2="${x}" y2="${y}"/>`
          : "";
      const label = i === 0 ? "Giza" : i === 1 ? "Cairo" : i === 2 ? "" : m[2];
      const tx = i === 0 ? -34 : 12,
        anchor = i === 0 ? "end" : "start";
      return `${lead}<g class="eg-pin" data-i="${i}"><circle class="halo" cx="${x}" cy="${y}" r="9"/><circle class="dot" cx="${x}" cy="${y}" r="6.5"/>${label ? `<text x="${+x + tx}" y="${+y + 4}" text-anchor="${anchor}">${label}</text>` : ""}</g>`;
    }).join("");
    return `
    ${banner("MUSEUM MAP", "Museums Across Egypt", "Tap a pin to see the museum, or pick one from the list.")}
    <section class="sec">
      <div class="mapwrap">
        <div class="gcard mapbox rv" style="--ry:40px">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of Egypt with museum pins">
            <path class="eg-land" d="${path(EGYPT)} Z"/>
            <path class="eg-river" d="${path(NILE)}"/><path class="eg-river" d="${path(DELTA1)}"/><path class="eg-river" d="${path(DELTA2)}"/>
            <text class="eg-sea" x="${X(27.5)}" y="${Y(32.3)}">MEDITERRANEAN SEA</text>
            <text class="eg-sea" x="${X(35.2)}" y="${Y(26.2)}" transform="rotate(62 ${X(35.2)} ${Y(26.2)})">RED SEA</text>
            ${pins}
          </svg>
          <div class="mapnote">Schematic map. Pins in Cairo and Giza are spread apart so they stay readable.</div>
        </div>
        <div class="mapside">
          <div class="maplist" id="maplist">${MAPMUS.map((m, i) => `<button data-i="${i}"><span>${m[1]}</span><small>${m[2]}</small></button>`).join("")}</div>
          <div class="gcard mapinfo" id="mapinfo"></div>
        </div>
      </div>
    </section>`;
  }
  function setupMap() {
    const info = document.getElementById("mapinfo");
    if (!info) return;
    const show = (i) => {
      const m = MAPMUS[i];
      info.innerHTML = `<img src="img/${m[0]}.jpg" alt="${m[1]}"/><h3>${m[1]}</h3><p>${m[2]}, Egypt</p><p>${m[8]}</p><p dir="rtl">${m[7]}</p>`;
      document
        .querySelectorAll("#maplist button,.eg-pin")
        .forEach((e) => e.classList.toggle("on", +e.dataset.i === i));
    };
    document.getElementById("maplist").onclick = (e) => {
      const b = e.target.closest("button");
      if (b) show(+b.dataset.i);
    };
    document
      .querySelectorAll(".eg-pin")
      .forEach((p) => (p.onclick = () => show(+p.dataset.i)));
    show(0);
  }
  NAV.splice(NAV.findIndex((n) => n[0] === "Collections") + 1, 0, [
    "Map",
    "globe",
  ]);
  if (typeof FA_NAV !== "undefined") FA_NAV.Map = "fa-map-location-dot";
  PAGES.Map = mapPage;
  const _setupPageMap = setupPage;
  setupPage = function () {
    _setupPageMap();
    if (page === "Map") setupMap();
  };
  renderNav();
  if (page === "Map") render(false);
})();

/* ================= Top Artifacts ================= */
/* Smart Museum - Top Artifacts page (offline, uses the site's own images and data) */
(function () {
  /* id, why it is famous (short), where it is kept, is it outside Egypt */
  const TOP = [
    [
      "tut-mask",
      "The most famous object from ancient Egypt, found on the mummy of Tutankhamun in 1922.",
      "Grand Egyptian Museum, Giza",
      false,
    ],
    [
      "rosetta-stone",
      "Its three scripts let Champollion read hieroglyphs in 1822.",
      "British Museum, London",
      true,
    ],
    [
      "nefertiti-bust",
      "Painted limestone bust from the Amarna period, a masterpiece of the sculptor Thutmose.",
      "Neues Museum, Berlin",
      true,
    ],
    [
      "khafre-statue",
      "Diorite statue of Khafre, builder of the second Giza pyramid.",
      "The Egyptian Museum, Cairo",
      false,
    ],
    [
      "narmer-palette",
      "Records the unification of Upper and Lower Egypt, around 3100 BC.",
      "The Egyptian Museum, Cairo",
      false,
    ],
    [
      "anubis-statue",
      "Guardian statue of Anubis, god of mummification, from Tutankhamun's tomb.",
      "Grand Egyptian Museum, Giza",
      false,
    ],
    [
      "hatshepsut-statue",
      "A statue of Hatshepsut, the queen who ruled Egypt as pharaoh.",
      "Several statues exist, in different museums",
      false,
    ],
    [
      "book-of-dead",
      "An illustrated Book of the Dead that guided the soul through the judgment of the afterlife.",
      "British Museum, London",
      true,
    ],
  ];
  const css = `
  .toplist{display:flex;flex-direction:column;gap:16px;max-width:980px;margin:0 auto}
  .toprow{display:flex;align-items:center;gap:22px;padding:14px 22px 14px 18px;cursor:pointer}
  .toprank{flex:none;width:58px;text-align:center;font-family:var(--serif);font-size:2.4rem;color:var(--gold2);text-shadow:0 0 18px rgba(242,166,59,.5)}
  .toprow:nth-child(n+4) .toprank{font-size:1.9rem;color:var(--gold)}
  .topimg{flex:none;width:96px;height:120px;border-radius:10px;overflow:hidden;background:#000}
  .topimg img{width:100%;height:100%;object-fit:contain;display:block}
  .toptxt{flex:1;min-width:0}
  .toptxt h3{font-family:var(--serif);color:#fff1cf;font-size:1.1rem;margin-bottom:2px}
  .toptxt .ar{text-align:left;color:#bfae8d;font-size:.85rem;margin-bottom:6px}
  .toptxt p{color:#cdbf9f;font-size:.9rem;line-height:1.5;margin:0 0 6px}
  .topmus{display:inline-block;font-size:.78rem;color:var(--gold2);border:1px solid rgba(242,195,106,.45);border-radius:14px;padding:2px 12px}
  .topmus.out{color:#bfae8d;border-style:dashed}
  .topnote{color:#8a7a58;font-size:.78rem;text-align:center;margin-top:18px}
  @media(max-width:700px){.toprow{gap:12px;padding:12px}.toprank{width:36px;font-size:1.6rem}.topimg{width:70px;height:88px}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function topPage() {
    return `
    ${banner("TOP ARTIFACTS", "The Most Famous Pieces", "Our ranking of the best-known artifacts of ancient Egypt, and where each one is kept today.")}
    <section class="sec">
      <div class="toplist">${TOP.map(([id, why, where, out], i) => {
        const a = ART.find((x) => x[0] === id),
          ar = SCAN_INFO[id][1];
        return `<div class="gcard toprow rv" data-go="Collections" style="--rd:${(i % 4) * 0.08}s;--ry:40px">
          <div class="toprank">${i + 1}</div>
          <div class="topimg"><img src="img/${id}.jpg" alt="${a[1]}"/></div>
          <div class="toptxt"><h3>${a[1]}</h3><div class="ar"><span dir="rtl">${ar}</span></div><p>${why}</p>
            <span class="topmus${out ? " out" : ""}">${where}${out ? " (outside Egypt)" : ""}</span></div>
        </div>`;
      }).join("")}</div>
      <div class="topnote">Ranking by fame is an editorial choice. Museum locations can change.</div>
    </section>`;
  }
  /* No nav tab on purpose: the header is already full. Reach it from the Home "Top Artifacts" tile. */
  PAGES.Top = topPage;
  if (page === "Top") render(false);
})();

/* ================= Top Places and Museums ================= */
/* Smart Museum - Top Places and Museums page (offline, no API) */
(function () {
  /* same museums, same order and same wording style as the About and Map pages */
  const MUSNOTE = {
    "grand-egyptian-museum":
      "Next to the Giza pyramids. Home of the full Tutankhamun collection.",
    "egyptian-museum": "In Tahrir Square, opened in 1902.",
    nmec: "In Fustat. Displays royal mummies.",
    "nubia-museum": "In Aswan. The history of Nubia.",
    "luxor-museum": "On the Nile corniche in Luxor.",
    "alexandria-museum": "Inside a restored palace in Alexandria.",
  };
  /* name, arabic, city, short fact */
  const PLACES = [
    [
      "Giza Pyramids and Sphinx",
      "أهرامات الجيزة وأبو الهول",
      "Giza",
      "The Great Pyramid was built for King Khufu about 4,500 years ago.",
    ],
    [
      "Karnak Temple",
      "معبد الكرنك",
      "Luxor",
      "One of the largest ancient temple complexes in the world.",
    ],
    [
      "Valley of the Kings",
      "وادي الملوك",
      "Luxor",
      "Royal tombs of the New Kingdom, including Tutankhamun's tomb.",
    ],
    [
      "Abu Simbel",
      "أبو سمبل",
      "Aswan",
      "Rock temples of Ramesses II, moved in the 1960s to save them from the rising Nile waters.",
    ],
    [
      "Philae Temple",
      "معبد فيلة",
      "Aswan",
      "Temple of the goddess Isis, moved to Agilkia Island.",
    ],
    [
      "Saqqara",
      "سقارة",
      "Giza",
      "Home of the Step Pyramid of Djoser, one of the oldest pyramids.",
    ],
  ];
  const css = `
  .pllist{display:flex;flex-direction:column;gap:14px;max-width:980px;margin:0 auto 10px}
  .plrow{display:flex;align-items:center;gap:20px;padding:12px 20px 12px 16px}
  .plrank{flex:none;width:50px;text-align:center;font-family:var(--serif);font-size:2rem;color:var(--gold2);text-shadow:0 0 16px rgba(242,166,59,.45)}
  .plimg{flex:none;width:150px;height:96px;border-radius:10px;overflow:hidden;background:#000}
  .plimg img{width:100%;height:100%;object-fit:cover;display:block}
  .plico{flex:none;width:56px;height:56px;border-radius:50%;border:1px solid rgba(242,195,106,.5);display:grid;place-items:center;color:var(--gold2);background:rgba(15,10,5,.6)}
  .pltxt{flex:1;min-width:0}
  .pltxt h3{font-family:var(--serif);color:#fff1cf;font-size:1.05rem;margin-bottom:2px}
  .pltxt .ar{color:#bfae8d;font-size:.85rem;margin-bottom:4px}
  .pltxt p{color:#cdbf9f;font-size:.9rem;line-height:1.5;margin:0 0 4px}
  .plcity{display:inline-block;font-size:.78rem;color:var(--gold2);border:1px solid rgba(242,195,106,.45);border-radius:14px;padding:2px 12px}
  .plnote{color:#8a7a58;font-size:.78rem;text-align:center;margin-top:16px}
  .pllink{display:flex;justify-content:center;margin-top:18px}
  @media(max-width:700px){.plrow{gap:10px;padding:10px}.plimg{width:96px;height:72px}.plrank{width:30px;font-size:1.4rem}.plico{display:none}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function placesPage() {
    const mus = MUS.map(
      ([id, n, c], i) => `
      <div class="gcard plrow rv" data-go="Map" style="--rd:${(i % 4) * 0.08}s;--ry:40px">
        <div class="plrank">${i + 1}</div>
        <div class="plimg"><img src="img/${id}.jpg" alt="${n}"/></div>
        <div class="pltxt"><h3>${n}</h3><p>${MUSNOTE[id]}</p><span class="plcity">${c}</span></div>
      </div>`,
    ).join("");
    const pl = PLACES.map(
      ([n, ar, c, f], i) => `
      <div class="gcard plrow rv" style="--rd:${(i % 4) * 0.08}s;--ry:40px">
        <div class="plrank">${i + 1}</div>
        <div class="plico">${ic("landmark", 26, 1.4)}</div>
        <div class="pltxt"><h3>${n}</h3><div class="ar"><span dir="rtl">${ar}</span></div><p>${f}</p><span class="plcity">${c}</span></div>
      </div>`,
    ).join("");
    return `
    ${banner("TOP PLACES", "Places and Museums to Visit", "Our short list of the museums and ancient sites every visitor to Egypt should know.")}
    <section class="sec">
      ${wtitle("Top Museums", "Tap a museum to see it on the map")}
      <div class="pllist">${mus}</div>
      ${wtitle("Top Places", "Ancient sites across Egypt")}
      <div class="pllist">${pl}</div>
      <div class="plnote">Ranking is an editorial choice. Please check opening hours and tickets with each site.</div>
    </section>`;
  }
  PAGES.Places = placesPage;
  /* link buttons to the new page (no new nav tab: the header is full) */
  const _setupPagePlaces = setupPage;
  setupPage = function () {
    _setupPagePlaces();
    const host =
      page === "Map"
        ? document.querySelector(".mapside")
        : page === "Top"
          ? document.querySelector(".sec")
          : null;
    if (host && !host.querySelector(".pllink")) {
      const d = document.createElement("div");
      d.className = "pllink";
      d.innerHTML = `<button class="primary sm" data-go="Places">Top Places and Museums ${ic("arrow", 14)}</button>`;
      host.appendChild(d);
    }
  };
  if (page === "Places") render(false);
})();
