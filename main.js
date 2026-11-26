document.addEventListener("DOMContentLoaded", () => {
  // Referensi Elemen DOM
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const eraFilters = document.getElementById("eraFilters");
  const timelineList = document.getElementById("timelineList");
  const archiveReader = document.getElementById("archiveReader");
  const mapPins = document.getElementById("mapPins");
  const siteDetailCard = document.getElementById("siteDetailCard");
  const pasalTabs = document.getElementById("pasalTabs");
  const gurindamCard = document.getElementById("gurindamCard");
  const toastEl = document.getElementById("toast");

  let activeEra = "all";
  let selectedTimelineId = TIMELINE_DATA[0].id;
  let selectedSiteId = HERITAGE_SITES[0].id;
  let selectedPasalIndex = 0;

  /* -----------------------------------------
     1. Navigasi Mobile
  ----------------------------------------- */
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  /* -----------------------------------------
     2. Linimasa Sejarah Interaktif
  ----------------------------------------- */
  function renderTimeline() {
    const filtered =
      activeEra === "all"
        ? TIMELINE_DATA
        : TIMELINE_DATA.filter((item) => item.era === activeEra);

    if (!filtered.some((item) => item.id === selectedTimelineId) && filtered.length > 0) {
      selectedTimelineId = filtered[0].id;
    }

    timelineList.innerHTML = filtered
      .map(
        (item) => `
        <button
          type="button"
          class="timeline-item ${item.id === selectedTimelineId ? "active" : ""}"
          data-id="${item.id}"
        >
          <span class="timeline-year">${item.year}</span>
          <h3>${item.title}</h3>
        </button>
      `
      )
      .join("");

    const activeEvent =
      filtered.find((item) => item.id === selectedTimelineId) || filtered[0];

    if (activeEvent) {
      archiveReader.innerHTML = `
        <span class="reader-badge">Arsip Tahun ${activeEvent.year}</span>
        <h3>${activeEvent.title}</h3>
        <p><strong>Ringkasan:</strong> ${activeEvent.summary}</p>
        <p>${activeEvent.detail}</p>
        <blockquote class="archive-quote">${activeEvent.quote}</blockquote>
      `;
    }
  }

  eraFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    eraFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    activeEra = btn.dataset.era;
    renderTimeline();
  });

  timelineList.addEventListener("click", (e) => {
    const itemBtn = e.target.closest(".timeline-item");
    if (!itemBtn) return;

    selectedTimelineId = Number(itemBtn.dataset.id);
    renderTimeline();
  });

  /* -----------------------------------------
     3. Peta Situs Bersejarah Interaktif
  ----------------------------------------- */
  function renderMap() {
    mapPins.innerHTML = HERITAGE_SITES.map(
      (site) => `
        <button
          type="button"
          class="map-pin ${site.id === selectedSiteId ? "active" : ""}"
          style="left: ${site.x}%; top: ${site.y}%;"
          data-site="${site.id}"
          aria-label="${site.name}"
          title="${site.name}"
        >
          ${site.number}
        </button>
      `
    ).join("");

    const site =
      HERITAGE_SITES.find((item) => item.id === selectedSiteId) || HERITAGE_SITES[0];

    siteDetailCard.innerHTML = `
      <div>
        <p class="eyebrow">Titik Lokasi #${site.number}</p>
        <h3>${site.name}</h3>
        <div class="site-meta">
          <span class="meta-pill">Berdiri: ${site.year}</span>
          <span class="meta-pill">${site.category}</span>
        </div>
        <p>${site.description}</p>
      </div>
      <div class="visitor-tip">
        <strong>Catatan Kunjungan:</strong> ${site.tip}
      </div>
    `;
  }

  mapPins.addEventListener("click", (e) => {
    const pin = e.target.closest(".map-pin");
    if (!pin) return;

    selectedSiteId = pin.dataset.site;
    renderMap();
  });

  /* -----------------------------------------
     4. Ruang Sastra Gurindam Dua Belas
  ----------------------------------------- */
  function renderGurindam() {
    pasalTabs.innerHTML = GURINDAM_DATA.map(
      (item, index) => `
        <button
          type="button"
          class="pasal-btn ${index === selectedPasalIndex ? "active" : ""}"
          data-index="${index}"
        >
          ${item.pasal}
        </button>
      `
    ).join("");

    const current = GURINDAM_DATA[selectedPasalIndex];

    gurindamCard.innerHTML = `
      <p class="eyebrow">${current.theme}</p>
      <h3>${current.pasal} — Raja Ali Haji (1847)</h3>
      <div class="gurindam-verse">${current.verse}</div>
      <p><strong>Makna Filosofis:</strong> ${current.meaning}</p>
      <div class="gurindam-footer">
        <span class="stat-item"><span>Sumber: Naskah Klasik Penyengat</span></span>
        <button type="button" class="btn btn-outline" id="copyVerseBtn">
          Salin Bait Gurindam
        </button>
      </div>
    `;

    const copyBtn = document.getElementById("copyVerseBtn");
    copyBtn.addEventListener("click", () => {
      const textToCopy = `${current.pasal} (Raja Ali Haji):\n\n${current.verse}`;
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast("Bait Gurindam berhasil disalin ke papan klip.");
      });
    });
  }

  pasalTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".pasal-btn");
    if (!tab) return;

    selectedPasalIndex = Number(tab.dataset.index);
    renderGurindam();
  });

  /* -----------------------------------------
     5. Utilitas Toast Notifikasi
  ----------------------------------------- */
  let toastTimer;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Inisialisasi tampilan awal
  renderTimeline();
  renderMap();
  renderGurindam();
});