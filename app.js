const defaultData = {
  lodges: [
    { year: "2026", name: "Athenian Shamrock Lodge", jurisdiction: "Athens, Greece", status: "Consecrated", consecration: "Consecrated in Corfu on 19 December 2026 by the Grand Commander, Sir Knight Paul Weldon Johnston, KGC." },
    { year: "2026", name: "Limerick Lodge", jurisdiction: "Kentucky", status: "Chartered" },
    { year: "2025", name: "Downpatrick Lodge", jurisdiction: "Kansas", status: "Chartered" },
    { year: "2024", name: "Buru Lodge", jurisdiction: "Pacific North-West", status: "Chartered" },
    { year: "2020", name: "Florida Lodge T.I.", jurisdiction: "Florida", status: "Time Immemorial" },
    { year: "2017", name: "Lorica Lodge T.I.", jurisdiction: "Indiana", status: "Time Immemorial" },
    { year: "2015", name: "Lodge Fourteen Forty Eight T.I.", jurisdiction: "England", status: "Time Immemorial" },
    { year: "2009", name: "Eri Lodge T.I.", jurisdiction: "England", status: "Time Immemorial" },
  ],
  officers: [
    { office: "Grand Commander", name: "Sir Knight Paul Weldon Johnston", postnominal: "KGC" },
    { office: "Grand Chancellor", name: "Sir Knight Simon Edwin Polkinghorne", postnominal: "KGC" },
    { office: "Grand Prelate", name: "Sir Knight Russell Eugene Bridges", postnominal: "" },
    { office: "Grand Registrar", name: "Sir Knight Christian Amine", postnominal: "KGC" },
    { office: "Grand Senior Warden", name: "Sir Knight Christopher Francis Hatton", postnominal: "" },
    { office: "Grand Junior Warden", name: "Sir Knight John David Cashion", postnominal: "" },
    { office: "Grand Master of Ceremonies", name: "Sir Knight Michael Scott Doxsee", postnominal: "KGC" },
    { office: "Grand Senior Deacon", name: "Sir Knight Robert Dupel", postnominal: "KGC" },
    { office: "Grand Junior Deacon", name: "Sir Knight Jean-Philippe Dakhil", postnominal: "" },
    { office: "Grand Herald", name: "Sir Knight Joseph Walter McIntyre", postnominal: "" },
    { office: "Grand Herald", name: "Sir Knight Jason Critchlow Varner", postnominal: "KGC" },
    { office: "Grand Pursuivant", name: "Sir Knight Ioannis Benetatos", postnominal: "" },
    { office: "Grand Pursuivant", name: "Sir Knight Graham John Hancock", postnominal: "" },
    { office: "Grand Pursuivant", name: "Sir Knight Simon David Robinson", postnominal: "" },
    { office: "Grand Deacon", name: "Sir Knight Thomas Anthony Lewis", postnominal: "" },
    { office: "Grand Sentinel", name: "Sir Knight Paul Stephen Hollebone", postnominal: "" }
  ],
  commanders: [
    { years: "1936-1988", name: "Sir Knight John Raymond Shute II", deceased: true },
    { years: "2006-2018", name: "Sir Knight David Lee Hargett, Jr.", deceased: true },
    { years: "2018-2024", name: "Sir Knight Dolan Allen Surratt" },
    { years: "2024", name: "Sir Knight Paul Weldon Johnston" }
  ],
  grandCross: [
    { year: "1988", name: "Sir Knight John Raymond Shute II", deceased: true },
    { year: "2006", name: "Sir Knight David Lee Hargett, Jr.", deceased: true },
    { year: "2006", name: "Sir Knight Dolan Allen Surratt" },
    { year: "2011", name: "Sir Knight Paul Weldon Johnston" },
    { year: "2013", name: "Sir Knight Simon Edwin Polkinghorne" },
    { year: "2017", name: "Sir Knight Michael Scott Doxsee" },
    { year: "2024", name: "Sir Knight Christian Amine" },
    { year: "2024", name: "Sir Knight Robert Dupel" },
    { year: "2024", name: "Sir Knight Matthew Fletcher" },
    { year: "2024", name: "Sir Knight Pierre Michel Louis Meste" },
    { year: "2025", name: "Sir Knight Jason Ward Miller" },
    { year: "2026", name: "Sir Knight Michel Vigeant" },
    { year: "2026", name: "Sir Knight Jason Critchlow Varner" },
    { year: "2026", name: "Sir Knight Yves Penne" }
  ],
  news: [
    {
      title: "Limerick Lodge receives its Charter",
      date: "1 June 2026",
      category: "Charter",
      text: "The Grand Commander granted a Charter to Limerick Lodge within the State of Kentucky, empowering Sir Knight Gregory Alan Raque to form and constitute the Lodge."
    },
    {
      title: "Yves Pennes receives Knight Grand Cross",
      date: "17 April 2026",
      category: "Honour",
      text: "Sir Knight Yves Pennes received the honour of Knight Grand Cross in recognition of invaluable services rendered to Freemasonry in the Order."
    },
    {
      title: "Lorica Lodge recognised as Time Immemorial",
      date: "10 August 2024",
      category: "Recognition",
      text: "Lorica Lodge, formerly Council, received a Charter and Time Immemorial status in recognition of its past achievements."
    }
  ],
  gallery: [
    {
      title: "Saint Patrick iconography",
      src: "assets/saint-patrick-portrait.jpg",
      caption: "A visual anchor for the Order's Christian and Irish symbolic language."
    },
    {
      title: "Fraternal fellowship",
      src: "assets/order-brethren.jpg",
      caption: "2015 Cambridge, England. Grand Commanders, left to right: D. Allen Surratt, KGC; David L. Hargett, KGC; Paul W. Johnston, KGC."
    },
    {
      title: "John Raymond Shute II",
      src: "assets/jray-plane-sepia-wide.jpg",
      caption: "Archival imagery connected with one of the listed Grand Commanders."
    }
  ]
};

const storageKey = "mosp-site-data";
const removedOfficers = new Set([
  "robert joseph currie",
  "daniel james mcmeeken",
  "daniel james mckeen"
]);
let data = loadData();
let showAllOfficers = true;

function loadData() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? removeRetiredListings(JSON.parse(saved)) : structuredClone(defaultData);
  } catch {
    return structuredClone(defaultData);
  }
}

function removeRetiredListings(content) {
  // Apply the published roll once to older saved copies, preserving custom content.
  if (content.rollRevision !== "2026-12-22") {
    const key = name => String(name || "").toLowerCase().replace(/[.,]/g, "").replace(/\s+/g, " ").trim();
    for (const section of ["lodges", "officers", "commanders", "grandCross"]) {
      const previous = Array.isArray(content[section]) ? content[section] : [];
      const official = new Set(defaultData[section].map(item => key(item.name)));
      content[section] = [
        ...defaultData[section].map(item => ({ ...previous.find(old => key(old.name) === key(item.name)), ...item })),
        ...previous.filter(item => !official.has(key(item.name)))
      ];
    }
    content.rollRevision = "2026-12-22";
  }
  content.lodges = content.lodges.filter(
    ({ name }) => String(name).trim().toLowerCase() !== "eolas lodge t.i."
  );
  const athenian = defaultData.lodges.find(item => item.name === "Athenian Shamrock Lodge");
  const matchesAthenian = item => String(item.name || "").trim().toLowerCase() === "athenian shamrock lodge";
  const existingAthenian = content.lodges.find(matchesAthenian);
  content.lodges = [{ ...existingAthenian, ...athenian }, ...content.lodges.filter(item => !matchesAthenian(item))];
  content.officers = content.officers.filter(({ name }) => {
    const normalized = String(name).trim().toLowerCase().replace(/^sir knight\s+/, "");
    return !removedOfficers.has(normalized);
  });
  return content;
}

function saveData() {
  removeRetiredListings(data);
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

if (window.SITE_I18N?.el) Object.assign(window.SITE_I18N.el, {
  "Deceased": "Αποβιώσας",
  "# Deceased": "# Αποβιώσαντες",
  "Grand Deacon": "Μέγας Διάκονος",
  "Athens, Greece": "Αθήνα, Ελλάδα",
  "Consecrated": "Καθιερωμένη",
  "The meaning of our name (in Greek)": "Η σημασία του ονόματός μας",
  "Consecrated in Corfu on 19 December 2026 by the Grand Commander, Sir Knight Paul Weldon Johnston, KGC.": "Καθιερώθηκε στην Κέρκυρα στις 19 Δεκεμβρίου 2026 από τον Μέγα Διοικητή, Ιππότη Paul Weldon Johnston, KGC."
});

const T = (text) => (window.I18N ? window.I18N.tr(text) : text);

function renderLodges(filter = "") {
  const grid = document.querySelector("#lodge-grid");
  const term = filter.trim().toLowerCase();
  const lodges = data.lodges.filter((item) => {
    const haystack = `${item.year} ${item.name} ${item.jurisdiction} ${item.status} ${item.consecration || ""} ${T(item.name)} ${T(item.jurisdiction)} ${T(item.status || "")}`.toLowerCase();
    return haystack.includes(term);
  });

  grid.innerHTML = lodges
    .map(
      (item) => `
        <article class="lodge-card${item.name === "Athenian Shamrock Lodge" ? " athenian-card" : ""}">
          <div>
            <span class="year">${escapeHtml(item.year)}</span>
            <h3>${escapeHtml(T(item.name))}</h3>
            <p>${escapeHtml(T(item.jurisdiction))}</p>
            ${item.consecration ? `<p class="consecration-note">${escapeHtml(T(item.consecration))}</p>` : ""}
            ${item.name === "Athenian Shamrock Lodge" ? `<button type="button" class="shamrock-info" data-shamrock-info aria-haspopup="dialog" aria-controls="shamrock-dialog"><span aria-hidden="true">☘️</span> ${escapeHtml(T("The meaning of our name (in Greek)"))}</button><a class="consecration-link" data-consecration-link href="#athenian-consecration">${escapeHtml(T("View consecration photographs"))}</a>` : ""}
          </div>
          <span class="status">${escapeHtml(T(item.status || "Listed"))}</span>
        </article>
      `
    )
    .join("");
}

function renderOfficers() {
  const list = document.querySelector("#officer-list");
  const officers = showAllOfficers ? data.officers : data.officers.slice(0, 7);
  list.innerHTML = officers
    .map(
      (item) => `
      <div class="officer-row">
        <span>${escapeHtml(T(item.office))}</span>
        <strong>${escapeHtml(window.I18N.knight(item.name))}${item.postnominal ? `, ${escapeHtml(item.postnominal)}` : ""}</strong>
      </div>
    `
    )
    .join("");
  document.querySelector("#toggle-officers").textContent = T(showAllOfficers ? "Show fewer" : "Show all");
}

function renderCompactList(selector, items, keyLabel) {
  document.querySelector(selector).innerHTML = items.map(item => `
      <div>
        <span>${escapeHtml(item[keyLabel])}</span>
        <strong>${escapeHtml(window.I18N.knight(item.name))}${item.deceased ? ` <abbr title="${escapeHtml(T("Deceased"))}" aria-label="${escapeHtml(T("Deceased"))}">#</abbr>` : ""}</strong>
      </div>
    `).join("") + (items.some(item => item.deceased) ? `<p class="deceased-note">${escapeHtml(T("# Deceased"))}</p>` : "");
}

function renderNews() {
  document.querySelector("#news-list").innerHTML = data.news
    .map(
      (item) => `
      <article class="news-card">
        <div class="news-meta">
          <span>${escapeHtml(window.I18N.date(item.date))}</span>
          <span>${escapeHtml(T(item.category || "Update"))}</span>
        </div>
        <h3>${escapeHtml(T(item.title))}</h3>
        <p>${escapeHtml(T(item.text))}</p>
      </article>
    `
    )
    .join("");
}

function renderGallery() {
  document.querySelector("#gallery-grid").innerHTML = data.gallery
    .map(
      (item) => `
      <article class="gallery-item"${item.src === "assets/saint-patrick-portrait.jpg" ? ' id="saint-patrick-iconography"' : ""}>
        ${item.src === "assets/saint-patrick-portrait.jpg" ? `<video controls playsinline preload="none" poster="assets/saint-patrick-portrait.jpg" aria-label="${escapeHtml(T(item.title))}"><source src="assets/saint-patrick-blessing.mp4" type="video/mp4" /></video>` : `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(T(item.title))}" />`}
        <div>
          <strong>${escapeHtml(T(item.title))}</strong>
          <p>${escapeHtml(T(item.caption))}</p>
          ${item.src === "assets/saint-patrick-portrait.jpg" ? '<p><a href="saint-patrick-blessing.html">☘️ ' + (document.documentElement.lang.startsWith("el") ? 'Βίντεο και κοινοποίηση' : 'Watch and share') + '</a></p>' : ""}
        </div>
      </article>
    `
    )
    .join("");
}

function renderContact() {
  const contact = (window.SITE_CONFIG && window.SITE_CONFIG.contact) || {};
  const list = document.querySelector("[data-contact-list]");
  const pending = document.querySelector("[data-contact-pending]");
  if (!list) return;
  const rows = [];
  if (contact.email) rows.push([T("Email"), `<a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>`]);
  if (contact.phone) rows.push([T("Telephone"), `<a href="tel:${escapeHtml(contact.phone.replace(/\s+/g, ""))}">${escapeHtml(contact.phone)}</a>`]);
  if (contact.address) rows.push([T("Postal address"), escapeHtml(contact.address)]);
  list.innerHTML = rows.map(([label, value]) => `<li><strong>${escapeHtml(label)}</strong>${value}</li>`).join("");
  if (pending) pending.hidden = rows.length > 0;
}

function renderAll() {
  renderLodges(document.querySelector("#lodge-search")?.value || "");
  renderOfficers();
  renderCompactList("#commanders-list", data.commanders, "years");
  renderCompactList("#grand-cross-list", data.grandCross, "year");
  renderNews();
  renderGallery();
  renderContact();
}

function wireNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });

  // Use the compact "Menu" button whenever the full menu does not fit beside the
  // brand and the language switch. Menu words are longer in some languages.
  const header = document.querySelector(".site-header");
  const fitNavigation = () => {
    header.classList.remove("nav-compact");
    if (getComputedStyle(nav).position === "absolute") return; // narrow screens already use the menu button
    const brand = header.querySelector(".brand").getBoundingClientRect();
    const lang = header.querySelector(".lang-switch")?.getBoundingClientRect();
    const links = nav.querySelectorAll("a");
    const first = links[0].getBoundingClientRect();
    const last = links[links.length - 1].getBoundingClientRect();
    const overflows = nav.scrollWidth > nav.clientWidth + 1 || first.left < brand.right + 4 || (lang && last.right > lang.left - 4);
    header.classList.toggle("nav-compact", overflows);
  };
  let fitFrame = 0;
  const scheduleFit = () => {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fitNavigation);
  };
  window.addEventListener("resize", scheduleFit);
  window.addEventListener("load", scheduleFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleFit);
  window.I18N.onChange(scheduleFit);
  scheduleFit();
}

function wireBuilder() {
  document.querySelectorAll(".builder-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".builder-tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".builder-form").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      document.querySelector(`[data-builder-panel="${button.dataset.builderTab}"]`).classList.add("active");
    });
  });

  document.querySelector('[data-builder-panel="news"]').addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    data.news.unshift(Object.fromEntries(form.entries()));
    event.currentTarget.reset();
    saveData();
    renderAll();
  });

  document.querySelector('[data-builder-panel="lodges"]').addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    data.lodges.unshift(Object.fromEntries(form.entries()));
    event.currentTarget.reset();
    saveData();
    renderAll();
  });

  document.querySelector('[data-builder-panel="officers"]').addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    data.officers.push(Object.fromEntries(form.entries()));
    event.currentTarget.reset();
    saveData();
    showAllOfficers = true;
    renderAll();
  });

  document.querySelector('[data-builder-panel="gallery"]').addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    data.gallery.unshift(Object.fromEntries(form.entries()));
    event.currentTarget.reset();
    saveData();
    renderAll();
  });

  document.querySelector("#export-json").addEventListener("click", () => {
    const json = JSON.stringify(data, null, 2);
    navigator.clipboard?.writeText(json);
    document.querySelector("#import-json").value = json;
  });

  document.querySelector("#import-data").addEventListener("click", () => {
    const raw = document.querySelector("#import-json").value;
    try {
      const imported = JSON.parse(raw);
      data = { ...structuredClone(defaultData), ...imported };
      saveData();
      renderAll();
      alert(T("Data imported."));
    } catch {
      alert(T("The JSON could not be read."));
    }
  });

  document.querySelector("#reset-data").addEventListener("click", () => {
    data = structuredClone(defaultData);
    saveData();
    renderAll();
  });
}

document.querySelector("#lodge-grid").addEventListener("click", (event) => {
  if (event.target.closest("[data-consecration-link]") || !event.target.closest(".athenian-card")) return;
  document.querySelector("#shamrock-dialog").showModal();
});
document.querySelector("#shamrock-close").addEventListener("click", () => document.querySelector("#shamrock-dialog").close());
document.querySelector("#shamrock-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
  }
});

document.querySelector("#lodge-search").addEventListener("input", (event) => renderLodges(event.target.value));
document.querySelector("#toggle-officers").addEventListener("click", () => {
  showAllOfficers = !showAllOfficers;
  renderOfficers();
});

// The Ritual link asks for the same access code as the Builder before opening the ritual site.
document.querySelector("#open-ritual").addEventListener("click", (event) => {
  event.preventDefault();
  const code = window.prompt(T("Enter the Ritual access code."));
  if (code !== "1966") {
    if (code !== null) window.alert(T("Incorrect access code."));
    return;
  }
  window.location.href = event.currentTarget.href;
});

document.querySelector("#open-builder").addEventListener("click", (event) => {
  const builder = document.querySelector("#builder");
  if (builder.hidden) {
    const code = window.prompt(T("Enter the Builder access code."));
    if (code !== "1966") {
      if (code !== null) window.alert(T("Incorrect access code."));
      return;
    }

    wireBuilder();
    builder.hidden = false;
    builder.inert = false;
    event.currentTarget.setAttribute("aria-expanded", "true");
  }
  builder.focus({ preventScroll: true });
  builder.scrollIntoView();
});

wireNavigation();
renderAll();
window.I18N.onChange(renderAll);

// Keep the captions under the two story photos the same height, whether the
// photos sit side by side or stack on narrow screens, and in every language.
function equaliseStoryCaptions() {
  const captions = document.querySelectorAll(".story-photo .caption");
  if (captions.length < 2) return;
  captions.forEach((caption) => { caption.style.minHeight = ""; });
  const tallest = Math.max(...Array.from(captions, (caption) => caption.offsetHeight));
  captions.forEach((caption) => { caption.style.minHeight = `${tallest}px`; });
}

let storyCaptionFrame = 0;
function scheduleStoryCaptions() {
  cancelAnimationFrame(storyCaptionFrame);
  storyCaptionFrame = requestAnimationFrame(equaliseStoryCaptions);
}

window.addEventListener("resize", scheduleStoryCaptions);
window.addEventListener("load", scheduleStoryCaptions);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleStoryCaptions);
window.I18N.onChange(scheduleStoryCaptions);
scheduleStoryCaptions();

