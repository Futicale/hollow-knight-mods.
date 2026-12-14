(() => {
  // Dictionnaire de traduction FR / EN
  const I18N = {
    fr: {
      skip: "Aller aux mods",
      title: "Archives d'Hallownest",
      subtitle: "Un catalogue de mods pour Hollow Knight. Cherche un mod, lis ses prérequis, puis télécharge-le chez son créateur.",
      searchPlaceholder: "Rechercher un mod ou un créateur...",
      guideBtn: "Guide d'installation",
      allCategory: "Tous",
      favCategory: "★ Mes Favoris",
      emptyTitle: "Aucun mod trouvé",
      emptyDesc: "Aucun mod ne correspond à ta recherche. Vérifie l'orthographe ou retire le filtre.",
      resetBtn: "Réinitialiser la recherche",
      footer: "Projet de fans, sans lien avec Team Cherry. Chaque mod appartient à son créateur : télécharge-le toujours depuis sa page officielle.",
      by: "Par",
      detailsBtn: "Détails",
      downloadBtn: "Télécharger",
      downloadOn: "Télécharger sur",
      requirementsTitle: "Prérequis et dépendances",
      countSingular: "1 mod affiché",
      countPlural: "{n} mods affichés",
      favAdd: "Ajouter aux favoris",
      favRemove: "Retirer des favoris",
      guideHtml: `
        <h2 id="guide-title">Guide d'installation</h2>
        <p>Il existe trois façons d'installer un mod. La première est la plus simple et convient à presque tout le monde.</p>
        <h3>1. Avec Lumafly (recommandé)</h3>
        <ol>
          <li>Télécharge <strong>Lumafly</strong> depuis sa page officielle, puis lance-le.</li>
          <li>Lumafly repère automatiquement ton dossier <em>Hollow Knight</em>.</li>
          <li>Clique sur <strong>Install</strong> à côté du mod voulu : les dépendances sont installées toutes seules.</li>
          <li>Lance le jeu : une section « Mods » apparaît dans les options.</li>
        </ol>
        <h3>2. Avec Scarab</h3>
        <p>Scarab fonctionne de la même manière. Choisis Lumafly ou Scarab, mais évite d'utiliser les deux en même temps.</p>
        <h3>3. Installation manuelle</h3>
        <ol>
          <li>Ouvre le dossier <code>hollow_knight_Data/Managed</code> de ton jeu.</li>
          <li>Installe l'<strong>API de modding</strong>, puis place le dossier du mod dans <code>Managed/Mods/</code>.</li>
          <li>N'oublie pas d'installer manuellement chaque dépendance indiquée dans la fenêtre « Détails ».</li>
        </ol>
        <div class="modal-note">Pense toujours à faire une copie de tes sauvegardes avant d'installer de nouveaux mods.</div>
      `
    },
    en: {
      skip: "Skip to mods",
      title: "Hallownest Archives",
      subtitle: "A mod catalog for Hollow Knight. Search for a mod, check its requirements, and download it from its creator.",
      searchPlaceholder: "Search a mod or creator...",
      guideBtn: "Installation Guide",
      allCategory: "All",
      favCategory: "★ Favorites",
      emptyTitle: "No mods found",
      emptyDesc: "No mod matches your search. Check your spelling or clear the active filter.",
      resetBtn: "Reset search",
      footer: "Fan-made project, not affiliated with Team Cherry. Every mod belongs to its creator: always download from official pages.",
      by: "By",
      detailsBtn: "Details",
      downloadBtn: "Download",
      downloadOn: "Download on",
      requirementsTitle: "Requirements & Dependencies",
      countSingular: "1 mod displayed",
      countPlural: "{n} mods displayed",
      favAdd: "Add to favorites",
      favRemove: "Remove from favorites",
      guideHtml: `
        <h2 id="guide-title">Installation Guide</h2>
        <p>There are three ways to install a mod. The first method is recommended for almost everyone.</p>
        <h3>1. With Lumafly (Recommended)</h3>
        <ol>
          <li>Download <strong>Lumafly</strong> from its official page and launch it.</li>
          <li>Lumafly automatically detects your <em>Hollow Knight</em> folder.</li>
          <li>Click <strong>Install</strong> next to the desired mod: dependencies are handled automatically.</li>
          <li>Launch the game: a "Mods" menu will appear in Options.</li>
        </ol>
        <h3>2. With Scarab</h3>
        <p>Scarab works similarly. Use either Lumafly or Scarab, but avoid mixing both on the same game installation.</p>
        <h3>3. Manual Installation</h3>
        <ol>
          <li>Open your game's <code>hollow_knight_Data/Managed</code> folder.</li>
          <li>Install the <strong>Modding API</strong>, then place the mod folder inside <code>Managed/Mods/</code>.</li>
          <li>Make sure to manually install all dependencies listed in the mod's "Details" window.</li>
        </ol>
        <div class="modal-note">Always back up your save files before trying new mods.</div>
      `
    }
  };

  // État de l'application
  let currentLang = localStorage.getItem("hk_lang") || "fr";
  let activeCategory = "ALL";
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("hk_favorites") || "[]");

  // Éléments DOM
  const grid = document.getElementById("mods-grid");
  const filtersBar = document.getElementById("filters-bar");
  const searchInput = document.getElementById("search-input");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");
  const modModal = document.getElementById("mod-modal");
  const modalContent = document.getElementById("modal-content");
  const guideModal = document.getElementById("guide-modal");
  const guideContent = document.getElementById("guide-content");
  const langToggle = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");

  const t = (key) => I18N[currentLang][key] || key;

  // Génère une couleur cohérente pour les visuels de remplacement
  const getHue = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    return Math.abs(hash) % 360;
  };

  // Sauvegarde des favoris
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      favorites = favorites.filter((favId) => favId !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("hk_favorites", JSON.stringify(favorites));
    renderFilters();
    renderMods();
  };

  // Mise à jour des textes statiques selon la langue
  const applyLanguage = () => {
    document.documentElement.lang = currentLang;
    langLabel.textContent = currentLang === "fr" ? "EN" : "FR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    guideContent.innerHTML = t("guideHtml");
    renderFilters();
    renderMods();
  };

  // Affichage des filtres
  const renderFilters = () => {
    const cats = typeof CATEGORIES !== "undefined" ? CATEGORIES : [];
    const items = [
      { id: "ALL", label: t("allCategory") },
      { id: "FAV", label: `${t("favCategory")} (${favorites.length})` },
      ...cats.map((cat) => ({ id: cat, label: cat }))
    ];

    filtersBar.innerHTML = items
      .map(
        (item) => `
        <button class="filter" data-cat="${item.id}" aria-pressed="${activeCategory === item.id}">
          ${item.label}
        </button>`
      )
      .join("");
  };

  // Affichage de la grille de mods
  const renderMods = () => {
    const allMods = typeof MODS !== "undefined" ? MODS : [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = allMods.filter((mod) => {
      const matchCat =
        activeCategory === "ALL" ||
        (activeCategory === "FAV" && favorites.includes(mod.id)) ||
        mod.category === activeCategory;

      const matchQuery =
        !q ||
        mod.name.toLowerCase().includes(q) ||
        mod.creator.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q);

      return matchCat && matchQuery;
    });

    resultCount.textContent =
      filtered.length === 1
        ? t("countSingular")
        : t("countPlural").replace("{n}", filtered.length);

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    grid.innerHTML = filtered
      .map((mod) => {
        const isFav = favorites.includes(mod.id);
        const hue = getHue(mod.name);
        const sourceName = mod.source || "Nexus Mods";
        const mediaHtml = mod.image
          ? `<img src="${mod.image}" alt="${mod.name}" loading="lazy" onerror="this.outerHTML='<div class=\'fallback\' style=\'--h:${hue}\'>${mod.name[0]}</div>'">`
          : `<div class="fallback" style="--h:${hue}">${mod.name[0]}</div>`;

        return `
        <article class="card">
          <div class="thumb">
            <span class="badge">${mod.category}</span>
            <button class="fav-btn ${isFav ? "is-fav" : ""}" data-fav="${mod.id}" title="${isFav ? t("favRemove") : t("favAdd")}" aria-label="${isFav ? t("favRemove") : t("favAdd")}">
              ${isFav ? "★" : "☆"}
            </button>
            ${mediaHtml}
          </div>
          <div class="card-body">
            <h3>${mod.name}</h3>
            <p class="creator">${t("by")} <strong>${mod.creator}</strong></p>
            <p class="summary">${mod.description}</p>
          </div>
          <div class="card-actions">
            <button class="btn btn-ghost" data-details="${mod.id}">${t("detailsBtn")}</button>
            <a href="${mod.url}" target="_blank" rel="noopener noreferrer" class="btn btn-vie" title="${t("downloadOn")} ${sourceName}">
              ⬇ ${t("downloadBtn")}
            </a>
          </div>
        </article>`;
      })
      .join("");
  };

  // Ouverture rapide et fluide de la modale Détails
  const openDetails = (id) => {
    const allMods = typeof MODS !== "undefined" ? MODS : [];
    const mod = allMods.find((m) => m.id === id);
    if (!mod) return;

    const hue = getHue(mod.name);
    const sourceName = mod.source || "Nexus Mods";
    const mediaHtml = mod.image
      ? `<img src="${mod.image}" alt="${mod.name}">`
      : `<div class="fallback" style="--h:${hue}">${mod.name[0]}</div>`;

    const reqList = (mod.requirements || [])
      .map((r) => `<li>${r}</li>`)
      .join("");

    modalContent.innerHTML = `
      <div class="modal-media">${mediaHtml}</div>
      <div class="modal-body">
        <h2 id="modal-title">${mod.name}</h2>
        <div class="modal-meta">
          <span class="badge">${mod.category}</span>
          <span>${t("by")} <strong>${mod.creator}</strong></span>
        </div>
        <p>${mod.details || mod.description}</p>
        ${reqList ? `<h3>${t("requirementsTitle")}</h3><ul>${reqList}</ul>` : ""}
        <div class="modal-actions">
          <a href="${mod.url}" target="_blank" rel="noopener noreferrer" class="btn btn-vie">
            ⬇ ${t("downloadOn")} ${sourceName}
          </a>
        </div>
      </div>
    `;

    document.body.classList.add("modal-open");
    modModal.showModal();
    modModal.scrollTop = 0;
  };

  const closeAllModals = () => {
    if (modModal.open) modModal.close();
    if (guideModal.open) guideModal.close();
    document.body.classList.remove("modal-open");
  };

  // Événements
  filtersBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    renderMods();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMods();
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    activeCategory = "ALL";
    renderFilters();
    renderMods();
  });

  grid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      toggleFavorite(favBtn.dataset.fav);
      return;
    }
    const detailsBtn = e.target.closest("[data-details]");
    if (detailsBtn) {
      openDetails(detailsBtn.dataset.details);
    }
  });

  document.getElementById("guide-btn").addEventListener("click", () => {
    document.body.classList.add("modal-open");
    guideModal.showModal();
    guideModal.scrollTop = 0;
  });

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "fr" ? "en" : "fr";
    localStorage.setItem("hk_lang", currentLang);
    applyLanguage();
  });

  // Fermeture fluide des modales (bouton croix, clic extérieur ou touche Échap)
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [modModal, guideModal].forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeAllModals();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
    });
  });

  // Initialisation
  applyLanguage();
})();
