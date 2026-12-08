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
