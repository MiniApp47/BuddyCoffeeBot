document.addEventListener("DOMContentLoaded", function () {
  const tg = window.Telegram.WebApp;
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#171020");
  tg.setBackgroundColor("#09060f");
  // --- CONFIGURATION DES CONTACTS (BUDDYCOFFEE) ---
  const contactLinks = [
    {
      name: "WHATSAPP",
      url: "https://wa.me/33746762060",
      id: "whatsapp",
      className: "whatsapp",
      text: "WHATSAPP 🟢",
      icon: "#icon-whatsapp",
    },
    {
      name: "SIGNAL",
      copyText: "@buddy_68.43",
      id: "signal",
      className: "signal",
      text: "SIGNAL 🔵",
      icon: "#icon-signal",
    },
    {
      name: "TELEGRAM",
      url: "https://t.me/buddyfrmz",
      id: "telegram",
      className: "telegram-canal",
      text: "TELEGRAM ✈️",
      icon: "#icon-telegram",
    },
  ];
  // --- DONNÉES BUDDYCOFFEE ---
  // Les tableaux products sont volontairement vides : tu peux ajouter les nouveaux produits ensuite
  // sans garder d'anciens produits de l'ancien bot par erreur.
  const appData = [
    {
      id: "HASH",
      name: "🍫 HASH",
      type: "Hash",
      quality: "🍫 HASH",
      image: "CategHash.jpg",
      farms: [
        {
          id: "JAUNE",
          name: "🟡 JAUNE",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "Cali Mousse 🗽",
              flag: "🇲🇦",
              name: "Cali Mousse 🗽",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductCM.png",
              video: "VideoCM.mov",
              description: "",
              tarifs: [
                { weight: "2g", price: 10.0 },
                { weight: "10g", price: 40.0 },
                { weight: "25g", price: 100.0 },
                { weight: "50g", price: 150.0 },
                { weight: "100g", price: 250.0 },
              ],
            },
          /*   {
              id: "la mousse",
              flag: "🇲🇦",
              name: "la mousse 🟡",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductLM.png",
              video: "VideoLM.mp4",
              description: "",
              tarifs: [
                { weight: "10g", price: 50.0 },
                { weight: "25g", price: 90.0 },
              ],
            }, */
          ],
        },
        {
          id: "DRY",
          name: "🏜️ DRY",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "Gelato 🔋",
              flag: "🇲🇦",
              name: "Gelato 🔋",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "DRY",
              image: "ProductGE.png",
              video: "VideoGE.mov",
              videos: ["VideoGE1.mov"],
              description: "",
              tarifs: [
                { weight: "1,5g", price: 10.0 },
                { weight: "3g", price: 20.0 },
                { weight: "10g", price: 60.0 },
                { weight: "50g", price: 250.0 },
                { weight: "100g", price: 450.0 },
              ],
            },
           /*  {
              id: "Dry premium",
              flag: "🇲🇦",
              name: "Dry premium 🏜️",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "DRY",
              image: "ProductDP.png",
              video: "VideoDP.mp4",
              description: "",
              tarifs: [
                { weight: "10g", price: 50.0 },
                { weight: "25g", price: 90.0 },
              ],
            }, */
          ],
        },
        {
          id: "FROZEN",
          name: "🧊 FROZEN",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "yamaha",
              flag: "🇲🇦",
              name: "🫒 Yamaha",
              farm: "BUDDY FARMZ 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductOF.png",
              video: "VideoOF.mov",
              description: "🫒 Olive Frozen",
              tarifs: [
                { weight: "1 Olive", price: 50.0 },
                { weight: "2 Olives", price: 90.0 },
                { weight: "5 Olives", price: 220.0 },
                { weight: "10 Olives", price: 400.0 },
              ],
            },
            {
              id: "Frozen",
              flag: "🇲🇦",
              name: "FRESH FROZEN 🥶",
              farm: "BUDDY FARMZ 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductFF.png",
              video: "VideoFF.mp4",
              description: "🌐 FRESH FROZEN 🌐",
              tarifs: [
                { weight: "2g", price: 20.0 },
                { weight: "5g", price: 50.0 },
                { weight: "10g", price: 80.0 },
                { weight: "25g", price: 200.0 },
                { weight: "50g", price: 350.0 },
                { weight: "100g", price: 600.0 },
              ],
            },
            /* {
              id: "Frozen",
              flag: "🇲🇦",
              name: "Frozen 🧊",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductF.png",
              video: "VideoF.mp4",
              description: "",
              tarifs: [
                { weight: "10g", price: 50.0 },
                { weight: "25g", price: 90.0 },
              ],
            }, */
          ],
        },
        {
          id: "PLASMA",
          name: "⚡ PLASMA",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "Plasma Statique",
              flag: "🇲🇦",
              name: "Plasma Static 🔮",
              farm: "BUDDY FARMZ 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductPQ.png",
              video: "VideoPQ.mov",
              description: "",
              tarifs: [
                { weight: "1,5g", price: 20.0 },
                { weight: "3,5g", price: 50.0 },
                { weight: "10g", price: 120.0 },
                { weight: "25g", price: 250.0 },
                { weight: "50g", price: 400.0 },
                { weight: "100g", price: 750.0 },
              ],
            },
           /*  {
              id: "Plasma static",
              flag: "🇲🇦",
              name: "Plasma static",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductPS.png",
              video: "VideoPS.mp4",
              description: "",
              tarifs: [
                { weight: "10g", price: 50.0 },
                { weight: "25g", price: 90.0 },
              ],
            }, */
          ],
        },
      ],
    },
    {
      id: "WEED",
      name: "🍀 WEED",
      type: "Weed",
      quality: "🍀 WEED",
      image: "CategWeed.jpg",
      farms: [
        {
          id: "CALI_US",
          name: "🇺🇸 CALI US",
          badgeText: "BuddyCoffee",
          products: [
             {
              id: "SWEETGAZ",
              flag: "🇺🇸",
              name: "SWEETGAZ ⛽",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Cali Usa",
              image: "ProductSW.png",
              video: "VideoSW.mov",
              description: "",
              tarifs: [
                { weight: "2g", price: 20.0 },
                { weight: "5g", price: 40.0 },
                { weight: "10g", price: 80.0 },
                { weight: "25g", price: 200.0 },
                { weight: "50g", price: 350.0 },
                { weight: "100g", price: 650.0 },
              ],
            },
             {
              id: "SKYWALKER",
              flag: "🇺🇸",
              name: "SKYWALKER 🌌",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Cali Usa",
              image: "ProductSKY.png",
              video: "VideoSKY.mov",
              description: "",
              tarifs: [
                { weight: "2g", price: 20.0 },
                { weight: "5g", price: 40.0 },
                { weight: "10g", price: 80.0 },
                { weight: "25g", price: 200.0 },
                { weight: "50g", price: 350.0 },
                { weight: "100g", price: 650.0 },
              ],
            },
          ],
        },
        {
          id: "CALI_CANADA",
          name: "🇨🇦 CALI CANADA",
          badgeText: "BuddyCoffee",
          products: [
            /* {
              id: "Cali 🇨🇦",
              flag: "🇨🇦",
              name: "Cali 🇨🇦",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductCC.png",
              video: "VideoCC.mp4",
              description: "",
              tarifs: [
                { weight: "10g", price: 50.0 },
                { weight: "25g", price: 90.0 },
              ],
            }, */
          ],
        },
        {
          id: "AMNESIA",
          name: "🌿 AMNÉSIA",
          badgeText: "BuddyCoffee",
          products: [
              {
              id: "Amnesia NL",
              flag: "🇳🇱",
              name: "Amnesia NL 🇳🇱",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Cali Usa",
              image: "ProductNL.png",
              video: "VideoNL.mp4",
              description: "",
              tarifs: [
                { weight: "3g", price: 20.0 },
                { weight: "10g", price: 60.0 },
                { weight: "50g", price: 250.0 },
                { weight: "100g", price: 450.0 },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "AUTRE",
      name: "✨ AUTRE",
      type: "Autre",
      quality: "✨ AUTRE",
      image: "CategAutre.jpg",
      farms: [
        {
          id: "COKE",
          name: "🌬️ COKE",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "végétale",
              flag: "",
              name: "Végétale 🌳",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductVE.png",
              video: "VideoVE.mov",
              videos:[ "VideoVE1.mov"],
              description: "",
              tarifs: [
                { weight: "1g", price: 60.0 },
                { weight: "5g", price: 250.0 },
                { weight: "10g", price: 450.0 },
              ],
            },
            {
              id: "C",
              flag: "",
              name: "C 🌬️",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductC.png",
              video: "VideoC.mp4",
              description: "",
              tarifs: [
                { weight: "1g", price: 60.0 },
                { weight: "5g", price: 250.0 },
                { weight: "10g", price: 450.0 },
              ],
            },
          ],
        },
        {
          id: "TAZ",
          name: "💊 TAZ",
          badgeText: "BuddyCoffee",
          products: [
              {
              id: "2cb",
              flag: "",
              name: "2cb 🔌",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Tz",
              image: "Product2C.png",
              video: "Video2C.mov",
              description: "melange Mdma/LSD",
              tarifs: [
                { weight: "1", price: 15.0 },
              ],
            },
              {
              id: "Tesla",
              flag: "",
              name: "Tesla 🔋",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Tz",
              image: "ProductTS.png",
              video: "VideoTS.mov",
              description: "280mg",
              tarifs: [
                { weight: "1", price: 10.0 },
              ],
            },
              {
              id: "Snap",
              flag: "",
              name: "Snap 👻",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Tz",
              image: "ProductSN.png",
              video: "VideoSN.mov",
              description: "280mg",
              tarifs: [
                { weight: "1", price: 10.0 },
              ],
            },
              {
              id: "Casa de papel",
              flag: "",
              name: "Casa de papel 🎭",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Tz",
              image: "ProductCA.png",
              video: "VideoCA.mov",
              description: "280mg",
              tarifs: [
                { weight: "1", price: 10.0 },
              ],
            },
            {
              id: "Bonbon",
              flag: "",
              name: "Bonbon 💊",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Tz",
              image: "ProductB.png",
              video: "VideoB.mp4",
              description: "",
              tarifs: [
                { weight: "1", price: 10.0 },
              ],
            },
          ],
        },
          {
          id: "MMC",
          name: "💡 MMC",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "3mmc",
              flag: "",
              name: "3mmc 💡",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "Product3C.png",
              video: "Video3C.mov",
              description: "",
              tarifs: [
                { weight: "1g", price: 20.0 },
                { weight: "5g", price: 80.0 },
                { weight: "10g", price: 120.0 },
              ],
            },
          ],
        },
          {
          id: "KETA",
          name: "🖋️ KETA",
          badgeText: "BuddyCoffee",
          products: [
            {
              id: "needels",
              flag: "",
              name: "needels 🧵",
              farm: "BuddySelection 🧤",
              promoEligible: true,
              type: "Jaune",
              image: "ProductNE.png",
              video: "VideoNE.mp4",
              description: "",
              tarifs: [
                { weight: "1g", price: 20.0 },
                { weight: "5g", price: 80.0 },
                { weight: "10g", price: 120.0 },
              ],
            },
          ],
        },
      ],
    },
  ];

  // --- VARIABLES D'ÉTAT ---
  let cart = [];
  let currentFilters = { searchTerm: "", quality: "all", farm: "all" };

  // NAVIGATION ETAT (Logique Pistachio)
  let currentView = "categories"; // 'categories', 'farms' (sous-cat), 'simple_products' (direct), 'products' (via farm)
  let currentCategoryId = null;
  let currentFarmId = null;
  let appliedPromo = null;
  let paymentMethod = "Espèce";
  let deliveryMode = "Livraison";

  const validPromoCodes = {};

  // --- SÉLECTEURS ---
  const pages = document.querySelectorAll(".page");
  const productListContainer = document.getElementById("product-list");
  const filterContainer = document.querySelector(".filters");
  const searchFilterWrapper =
    document.getElementById("search-filter").parentElement;
  const qualityFilterWrapper =
    document.getElementById("quality-filter").parentElement;
  const farmFilterWrapper =
    document.getElementById("farm-filter").parentElement;

  function getProductById(productId) {
    for (const category of appData) {
      if (category.products) {
        const product = category.products.find((p) => p.id === productId);
        if (product) return product;
      }
      if (category.farms) {
        for (const farm of category.farms) {
          const product = farm.products.find((p) => p.id === productId);
          if (product) return product;
        }
      }
    }
    return undefined;
  }

  function showPage(pageId) {
    pages.forEach((p) => p.classList.remove("active"));
    const page = document.getElementById(pageId);
    if (page) page.classList.add("active");

    const homeNav = document.getElementById("nav-menu");
    const infoNav = document.getElementById("nav-info");
    const contactNav = document.getElementById("nav-contact");

    if (homeNav) homeNav.classList.remove("active");
    if (infoNav) infoNav.classList.remove("active");
    if (contactNav) contactNav.classList.remove("active");

    if (pageId === "page-contact") contactNav.classList.add("active");
    else if (pageId === "page-info") infoNav.classList.add("active");
    else homeNav.classList.add("active");
  }

  // --- RENDER HOME (Logique Pistachio adaptée) ---
  function renderHomePage() {
    filterContainer.style.display = "flex";

    // Nettoyage boutons retour
    const existingBackBtnCat = filterContainer.querySelector(
      ".back-to-categories-btn",
    );
    if (existingBackBtnCat) existingBackBtnCat.remove();
    const existingBackBtnFarm =
      filterContainer.querySelector(".back-to-farms-btn");
    if (existingBackBtnFarm) existingBackBtnFarm.remove();

    // 1. Vue CATÉGORIES (Racine)
    if (currentView === "categories") {
      renderCategoryList();
      searchFilterWrapper.style.display = "none";
      farmFilterWrapper.style.display = "none";
      qualityFilterWrapper.style.display = "flex";
      productListContainer.style.gridTemplateColumns = "repeat(1, 1fr)";

      // 2. Vue SOUS-CATÉGORIES (Liste Farms)
    } else if (currentView === "farms") {
      renderFarmList(currentCategoryId); // Affiche la liste Frozen/Static...
      searchFilterWrapper.style.display = "none";
      farmFilterWrapper.style.display = "none";
      qualityFilterWrapper.style.display = "none";
      productListContainer.style.gridTemplateColumns = "repeat(1, 1fr)"; // Liste verticale

      // Bouton Retour
      const category = appData.find((c) => c.id === currentCategoryId);
      createBackButton("back-to-categories-btn", category.name);

      // 3. Vue PRODUITS DIRECTS (ex: Edibles)
    } else if (currentView === "simple_products") {
      renderProductListSimple(currentCategoryId);
      searchFilterWrapper.style.display = "flex";
      farmFilterWrapper.style.display = "flex";
      qualityFilterWrapper.style.display = "none";
      productListContainer.style.gridTemplateColumns = "repeat(2, 1fr)";

      const category = appData.find((c) => c.id === currentCategoryId);
      createBackButton("back-to-categories-btn", category.name);

      // 4. Vue PRODUITS VIA SOUS-CAT (ex: Hash -> Frozen -> Produits)
    } else if (currentView === "products") {
      renderProductList(currentCategoryId, currentFarmId);
      searchFilterWrapper.style.display = "flex";
      farmFilterWrapper.style.display = "flex";
      qualityFilterWrapper.style.display = "none";
      productListContainer.style.gridTemplateColumns = "repeat(2, 1fr)";

      const category = appData.find((c) => c.id === currentCategoryId);
      const farm = category.farms.find((f) => f.id === currentFarmId);
      createBackButton("back-to-farms-btn", farm.name);
    }
  }

  function createBackButton(className, text) {
    const backButton = document.createElement("button");
    backButton.className = className;
    backButton.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg> ${text}`;
    // Style inline pour correspondre à ton design
    backButton.style.cssText = `
            background: linear-gradient(180deg, black, transparent); 
            border-bottom: 2px solid #a855f7;
            border-top: none; border-left: none; border-right: none;
            color: white; padding: 10px 15px; 
            border-radius: 10px; font-size: 1.1rem; 
            font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box; margin-top: 3vh; font-family: Copperplate;
        `;
    filterContainer.prepend(backButton);
  }

  // --- MODIFIÉ : renderCategoryList (CORRIGÉ POUR LE SELECT) ---
  function renderCategoryList() {
    const filteredCategories = appData.filter((category) => {
      // 1. Filtre Recherche (Barre de texte)
      const searchMatch = category.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());

      // 2. Filtre Dropdown (Le Select "Qualité") - C'est cette ligne qui manquait !
      const qualityMatch =
        currentFilters.quality === "all" ||
        category.quality === currentFilters.quality;

      // On retourne VRAI seulement si les deux conditions sont remplies
      return searchMatch && qualityMatch;
    });

    productListContainer.innerHTML = "";

    if (filteredCategories.length === 0) {
      // Message si on filtre et qu'il n'y a rien
      productListContainer.innerHTML =
        '<p class="no-results" style="grid-column: 1/-1; text-align: center; padding: 20px; color: #888;">Aucune catégorie ne correspond.</p>';
      return;
    }

    filteredCategories.forEach((category) => {
      const card = document.createElement("div");
      card.className = "category-card";
      card.dataset.categoryId = category.id;
      // On garde ton affichage image
      card.innerHTML = `<img src="${category.image}" alt="${category.name}">`;
      productListContainer.appendChild(card);
    });
  }

  // --- RENDER SOUS-CATÉGORIES (LISTE STYLE PISTACHIO) ---
  function renderFarmList(categoryId) {
    const category = appData.find((c) => c.id === categoryId);
    if (!category) return;

    const farms = category.farms;
    productListContainer.style.gridTemplateColumns = "1fr"; // Liste verticale
    productListContainer.style.gap = "10px";
    productListContainer.innerHTML = "";

    farms.forEach((farm) => {
      const btn = document.createElement("div");
      btn.className = "farm-list-btn"; // Utilise le CSS ajouté
      btn.dataset.farmId = farm.id;

      const productCount = farm.products.length;
      const countText = productCount > 0 ? `${productCount} prod.` : "";

      btn.innerHTML = `
            <div class="farm-btn-left">
                <div class="farm-btn-info">
                    <span class="farm-btn-title">${farm.name}</span>
                    <span class="farm-btn-subtitle">${farm.badgeText || countText}</span>
                </div>
            </div>
            <div class="farm-btn-right">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6e6e73" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </div>`;
      productListContainer.appendChild(btn);
    });
  }

  // RENDER PRODUITS DIRECTS (Pour Edibles)
  function renderProductListSimple(categoryId) {
    const category = appData.find((c) => c.id === categoryId);
    if (!category || !category.products) return;

    const filteredProducts = category.products.filter((product) => {
      return product.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());
    });

    productListContainer.innerHTML = "";
    renderProductCards(filteredProducts);
  }

  // RENDER PRODUITS VIA SOUS-CAT (Pour Hash/Weed)
  function renderProductList(categoryId, farmId) {
    const category = appData.find((c) => c.id === categoryId);
    const farm = category.farms.find((f) => f.id === farmId);
    if (!farm) return;

    const filteredProducts = farm.products.filter((product) => {
      return product.name
        .toLowerCase()
        .includes(currentFilters.searchTerm.toLowerCase());
    });

    productListContainer.innerHTML = "";
    renderProductCards(filteredProducts);
  }

  // Helper pour générer les cartes produits
  function renderProductCards(products) {
    if (products.length === 0) {
      productListContainer.innerHTML =
        '<p class="no-results">Aucun produit trouvé.</p>';
      return;
    }
    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card product-item-card";
      card.dataset.productId = product.id;

      let flagHTML = product.flag
        ? `<span class="product-flag">${product.flag}</span>`
        : "";
      card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="info">
                    <div class="name">${product.name} ${flagHTML}</div>
                    <div class="farm">${product.farm}</div>
                    <div class="price">${product.tarifs[0].price.toFixed(2)}€</div>
                </div>`;
      productListContainer.appendChild(card);
    });
  }

  // --- PAGE PRODUIT ---
  function renderProductPage(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const videoElement = document.querySelector("#page-product .product-video");
    if (videoElement) {
      videoElement.src = product.video || "";
      videoElement.poster = product.image;
    }

    document.getElementById("product-page-title").innerText = product.name;
    const detailsContainer = document.getElementById("product-details-content");

    let tarifsHTML = product.tarifs
      .map(
        (tarif) => `
        <div class="tarif-item">
            <div class="box-tarif">
                <div class="tarif-wieght">${tarif.weight}</div>
                <div class="tarif-price">${tarif.price.toFixed(2)}€</div>
            </div>
            <button class="add-to-cart-btn" data-product-id="${product.id}" data-weight="${tarif.weight}" data-price="${tarif.price}">
                <svg width="20" height="20"><use href="#icon-cart"/></svg>
            </button>
        </div>`,
      )
      .join("");

    // --- DANS TA FONCTION renderProductPage ---
    detailsContainer.innerHTML = `
<div class="name">${product.name}</div>
<div class="farm">${product.farm}</div>
${product.description ? `<div class="product-description">${product.description}</div>` : ""} 
<h4 class="tarifs-title">💰 Tarifs disponibles :</h4>
<div class="tarifs-grid-container">${tarifsHTML}</div>
`;
    showPage("page-product");
  }

  // --- PANIER & CONFIRMATION ---
  function renderCart() {
    const cartContainer = document.getElementById("cart-items-container");
    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Votre panier est vide.</p>";
      document.getElementById("cart-total-price").innerText = "0.00€";
      updateCartCount();
      return;
    }
    cartContainer.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <div class="name">${item.name}</div>
                    <div class="gram" >${item.weight} - ${item.unitPrice.toFixed(2)}€</div>
                    <div class="price">${item.totalPrice.toFixed(2)}€</div>
                </div>
                <div class="quantity-selector">
                    <button class="quantity-btn" data-action="decrease" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
            </div>`,
      )
      .join("");

    const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    document.getElementById("cart-total-price").innerText =
      `${total.toFixed(2)}€`;
    updateCartCount();
  }

  function renderConfirmation() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    let subTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    let discount = 0;
    let discountableAmount = 0;

    if (appliedPromo) {
      const promo = validPromoCodes[appliedPromo];
      if (promo.appliesTo === "eligible") {
        cart.forEach((item) => {
          const product = getProductById(item.productId);
          if (product && product.promoEligible)
            discountableAmount += item.totalPrice;
        });
      } else {
        discountableAmount = subTotal;
      }
      if (promo.type === "percent")
        discount = (discountableAmount * promo.value) / 100;
      else discount = promo.value;
    }
    if (discount > subTotal) discount = subTotal;
    const totalPrice = subTotal - discount;

    document.getElementById("confirmation-items-count").innerText =
      `${totalItems} article${totalItems > 1 ? "s" : ""}`;
    document.getElementById("confirmation-total-price").innerText =
      `${totalPrice.toFixed(2)}€`;

    const itemsList = document.getElementById("confirmation-items-list");
    itemsList.innerHTML = cart
      .map(
        (item, index) => `
             <div class="cart-item" style="border-bottom:1px solid #333;">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <div style="color:white; font-weight:bold;">${index + 1}. ${item.name}</div>
                    <div style="color:#aaa;">Qté: ${item.quantity}x ${item.weight}</div>
                    <div style="color:#aaa;">PU: ${item.unitPrice.toFixed(2)}€</div>
                </div>
            </div>`,
      )
      .join("");

    const promoInputContainer = document.getElementById(
      "promo-input-container",
    );
    const promoAppliedContainer = document.getElementById(
      "promo-applied-container",
    );
    if (promoInputContainer && promoAppliedContainer) {
      if (appliedPromo) {
        promoInputContainer.style.display = "none";
        promoAppliedContainer.style.display = "flex";
        const promoAppliedText = document.getElementById("promo-applied-text");
        if (promoAppliedText)
          promoAppliedText.innerText = `Code "${appliedPromo}" appliqué !`;
      } else {
        promoInputContainer.style.display = "flex";
        promoAppliedContainer.style.display = "none";
        const promoCodeInput = document.getElementById("promo-code-input");
        if (promoCodeInput) promoCodeInput.value = "";
      }
    }

    document.querySelectorAll(".payment-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.method === paymentMethod);
    });

    // Préremplit le contact avec les informations Telegram quand elles sont disponibles.
    const clientContactInput = document.getElementById("client-contact");
    if (clientContactInput && !clientContactInput.value.trim()) {
      const telegramUser = tg.initDataUnsafe && tg.initDataUnsafe.user;
      if (telegramUser) {
        if (telegramUser.username) {
          clientContactInput.value = `@${telegramUser.username}`;
        } else {
          const fullName = [telegramUser.first_name, telegramUser.last_name]
            .filter(Boolean)
            .join(" ");
          clientContactInput.value = fullName
            ? `${fullName} - Telegram ID: ${telegramUser.id}`
            : `Telegram ID: ${telegramUser.id}`;
        }
      }
    }

    document.querySelectorAll(".delivery-mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === deliveryMode);
    });

    const summaryContainer = document.getElementById("confirmation-summary");
    let summaryHTML = `
            <div class="summary-line"><span>Sous-total:</span><span>${subTotal.toFixed(2)}€</span></div>
        `;
    if (discount > 0) {
      summaryHTML += `<div class="summary-line discount"><span>Réduction:</span><span>-${discount.toFixed(2)}€</span></div>`;
    }
    summaryHTML += `<div class="summary-line total"><span>💰 Total final:</span><span>${totalPrice.toFixed(2)}€</span></div>`;
    summaryContainer.innerHTML = summaryHTML;
    showPage("page-confirmation");
  }

  // --- ACTIONS DIVERSES ---
  function renderContactPage() {
    const linksContainer = document.getElementById("contact-links-container");

    linksContainer.innerHTML = contactLinks
      .map((link) => {
        // Signal = copie le pseudo
        if (link.copyText) {
          return `
                <a href="#"
                   class="contact-link ${link.className} contact-copy-btn"
                   data-copy="${link.copyText}">
                    <svg width="24" height="24">
                        <use href="${link.icon}"/>
                    </svg>
                    <span>${link.text}</span>
                </a>
            `;
        }

        // WhatsApp / Telegram = ouvre le lien
        return `
            <a href="${link.url}"
               class="contact-link ${link.className}"
               target="_blank"
               rel="noopener noreferrer">
                <svg width="24" height="24">
                    <use href="${link.icon}"/>
                </svg>
                <span>${link.text}</span>
            </a>
        `;
      })
      .join("");
  }

  function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll(".cart-count");
    cartCountElements.forEach((el) => {
      el.innerText = count;
      el.style.display = count > 0 ? "flex" : "none";
    });
  }

  // --- FILTRES (CORRIGÉ) ---
  function populateFilters() {
    const searchFilter = document.getElementById("search-filter");
    const qualityFilter = document.getElementById("quality-filter");
    const farmFilter = document.getElementById("farm-filter");

    // 1. On rassemble tous les produits pour trouver toutes les "Farms" existantes
    const allNestedProducts = [];
    appData.forEach((category) => {
      if (category.farms) {
        // Si sous-catégories
        category.farms.forEach((subCat) =>
          allNestedProducts.push(...subCat.products),
        );
      } else if (category.products) {
        // Si produits directs
        allNestedProducts.push(...category.products);
      }
    });

    // 2. Remplissage du SELECT "QUALITÉ" (Pour filtrer les Catégories sur l'accueil)
    // On récupère la propriété "quality" de chaque catégorie dans appData
    const categoryQualities = appData.map((c) => c.quality).filter(Boolean);
    // On enlève les doublons
    const qualities = ["all", ...new Set(categoryQualities)];

    if (qualityFilter) {
      qualityFilter.innerHTML = qualities
        .map(
          (q) =>
            `<option value="${q}">${q === "all" ? "🔍 FILTRER CATÉGORIE" : q}</option>`,
        )
        .join("");

      // Action quand on change la qualité
      qualityFilter.addEventListener("change", (e) => {
        currentFilters.quality = e.target.value;
        renderHomePage();
      });
    }

    // 3. Remplissage du SELECT "FARM" (Pour filtrer les Produits)
    const productFarms = allNestedProducts.map((p) => p.farm).filter(Boolean);
    const farms = ["all", ...new Set(productFarms)];

    if (farmFilter) {
      farmFilter.innerHTML = farms
        .map(
          (f) =>
            `<option value="${f}">${f === "all" ? "👨‍🌾 TOUTES les Farms" : f}</option>`,
        )
        .join("");

      // Action quand on change la farm
      farmFilter.addEventListener("change", (e) => {
        currentFilters.farm = e.target.value;
        renderHomePage();
      });
    }

    // 4. Action de la barre de recherche
    if (searchFilter) {
      searchFilter.addEventListener("input", (e) => {
        currentFilters.searchTerm = e.target.value;
        renderHomePage();
      });
    }
  }

  let notificationTimeout;
  function showNotification(message) {
    const notification = document.getElementById("notification-toast");
    if (!notification) return;
    clearTimeout(notificationTimeout);
    notification.classList.remove("show");
    void notification.offsetWidth;
    notification.innerText = message;
    notification.classList.add("show");
    notificationTimeout = setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  }

  function addToCart(productId, weight, price) {
    const cartItemId = `${productId}-${weight}`;
    const existingItem = cart.find((item) => item.id === cartItemId);
    const product = getProductById(productId);

    if (existingItem) {
      existingItem.quantity++;
      existingItem.totalPrice = existingItem.quantity * existingItem.unitPrice;
    } else {
      cart.push({
        id: cartItemId,
        productId: productId,
        name: product.name,
        image: product.image,
        weight: weight,
        quantity: 1,
        unitPrice: price,
        totalPrice: price,
      });
    }
    renderCart();
    tg.HapticFeedback.notificationOccurred("success");
    showNotification("✅ Produit ajouté au panier !");
  }

  function updateQuantity(cartItemId, action) {
    const item = cart.find((i) => i.id === cartItemId);
    if (!item) return;
    if (action === "increase") item.quantity++;
    else if (action === "decrease") item.quantity--;

    if (item.quantity <= 0) cart = cart.filter((i) => i.id !== cartItemId);
    else item.totalPrice = item.quantity * item.unitPrice;
    renderCart();
    if (
      document.getElementById("page-confirmation").classList.contains("active")
    )
      renderConfirmation();
  }

  function formatOrderMessage() {
    const clientContact =
      document.getElementById("client-contact")?.value.trim() ||
      "Non renseigné";
    const clientAddress =
      document.getElementById("client-address")?.value.trim() ||
      "Non renseignée";

    let subTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    let discount = 0;

    if (appliedPromo) {
      const promo = validPromoCodes[appliedPromo];
      let discountableAmount = 0;
      if (promo.appliesTo === "eligible") {
        cart.forEach((item) => {
          const product = getProductById(item.productId);
          if (product && product.promoEligible)
            discountableAmount += item.totalPrice;
        });
      } else {
        discountableAmount = subTotal;
      }
      if (promo.type === "percent")
        discount = (discountableAmount * promo.value) / 100;
      else discount = promo.value;
    }

    if (discount > subTotal) discount = subTotal;
    const totalPrice = subTotal - discount;

    const date = new Date();
    const formattedDate = `${date.getDate()} ${date.toLocaleString("fr-FR", { month: "long" })} ${date.getFullYear()} à ${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;

    let message = "☕ NOUVELLE COMMANDE BUDDYCOFFEE\n\n";

    message += "1️⃣ CONTACT CLIENT\n";
    message += `${clientContact}\n\n`;

    message += "2️⃣ COMMANDE EXACTE\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   • ${item.quantity} x ${item.weight}\n`;
      message += `   • ${item.unitPrice.toFixed(2)} EUR / unité\n`;
      message += `   • Sous-total : ${item.totalPrice.toFixed(2)} EUR\n`;
    });
    message += `\nTOTAL : ${totalPrice.toFixed(2)} EUR\n`;
    if (discount > 0)
      message += `Réduction (${appliedPromo}) : -${discount.toFixed(2)} EUR\n`;
    message += `Paiement : ${paymentMethod}\n\n`;

    message += "3️⃣ ADRESSE\n";
    message += `${clientAddress}\n\n`;

    message += "4️⃣ MODE\n";
    message += `${deliveryMode === "Livraison" ? "🚚 Livraison" : "🤝 Meet-up"}\n\n`;

    message += `Commande passée le : ${formattedDate}`;
    return message;
  }

  // --- GESTION CLICK ---
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      const pageId = item.dataset.page;
      if (!pageId) return;
      if (pageId === "page-contact") renderContactPage();
      if (pageId === "page-home") {
        currentView = "categories";
        currentCategoryId = null;
        currentFarmId = null;
        currentFilters.searchTerm = "";
        document.getElementById("search-filter").value = "";
        renderHomePage();
      }
      showPage(pageId);
    });
  });

  document.body.addEventListener("click", function (e) {
    const target = e.target;

    const copyContactButton = target.closest(".contact-copy-btn");
    if (copyContactButton) {
      const textToCopy = copyContactButton.dataset.copy;
      const fallbackCopy = () => {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
        showNotification(`✅ ${textToCopy} copié !`);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(() => showNotification(`✅ ${textToCopy} copié !`))
          .catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      return;
    }

    if (target.closest("#copy-order-btn")) {
      const copyBtn = document.getElementById("copy-order-btn");
      const contactBtn = document.getElementById("confirm-order-button");
      copyBtn.classList.remove("main-action-btn");
      copyBtn.classList.add("secondary-action-btn");
      contactBtn.classList.remove("secondary-action-btn");
      contactBtn.classList.add("main-action-btn");
      contactBtn.disabled = false;
      return;
    }

    // 1. CLIC CATEGORIE
    const categoryCard = target.closest(".category-card");
    if (categoryCard) {
      const category = appData.find(
        (c) => c.id === categoryCard.dataset.categoryId,
      );

      if (category.products) {
        // Si produits directs (Edibles, Extract)
        currentView = "simple_products";
        currentCategoryId = category.id;
      } else if (category.farms) {
        // Si sous-catégories (Hash, Weed)
        currentView = "farms";
        currentCategoryId = category.id;
      }
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // 2. CLIC FARM (Sous-Catégorie)
    const farmBtn = target.closest(".farm-list-btn");
    if (farmBtn) {
      currentView = "products";
      currentFarmId = farmBtn.dataset.farmId;
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // 3. RETOUR CATEGORIES
    if (target.closest(".back-to-categories-btn")) {
      currentView = "categories";
      currentCategoryId = null;
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // 4. RETOUR FARMS
    if (target.closest(".back-to-farms-btn")) {
      currentView = "farms";
      currentFarmId = null;
      currentFilters.searchTerm = "";
      document.getElementById("search-filter").value = "";
      renderHomePage();
      return;
    }

    // 5. PRODUITS / ACTIONS
    const productCard = target.closest(".product-item-card");
    if (productCard) {
      if (productCard.classList.contains("unclickable")) return;
      renderProductPage(productCard.dataset.productId);
      return;
    }

    if (target.closest(".accordion-header")) {
      const accordionItem = target.closest(".accordion-header").parentElement;
      document
        .querySelectorAll("#page-info .accordion-item.active")
        .forEach((item) => {
          if (item !== accordionItem) item.classList.remove("active");
        });
      accordionItem.classList.toggle("active");
      return;
    }

    if (target.closest("#apply-promo-btn")) {
      const input = document.getElementById("promo-code-input");
      const code = input.value.toUpperCase();
      if (validPromoCodes[code]) {
        appliedPromo = code;
        tg.HapticFeedback.notificationOccurred("success");
        showNotification("✅ Code promo appliqué !");
      } else {
        appliedPromo = null;
        tg.HapticFeedback.notificationOccurred("error");
        showNotification("❌ Code promo invalide.");
      }
      renderConfirmation();
    }

    if (target.closest("#remove-promo-btn")) {
      appliedPromo = null;
      showNotification("Code promo retiré.");
      renderConfirmation();
    }

    if (target.closest(".payment-btn")) {
      paymentMethod = target.closest(".payment-btn").dataset.method;
      document.querySelectorAll(".payment-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.method === paymentMethod);
      });
    }

    if (target.closest(".delivery-mode-btn")) {
      deliveryMode = target.closest(".delivery-mode-btn").dataset.mode;
      document.querySelectorAll(".delivery-mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === deliveryMode);
      });
    }

    if (target.closest(".add-to-cart-btn")) {
      const btn = target.closest(".add-to-cart-btn");
      addToCart(
        btn.dataset.productId,
        btn.dataset.weight,
        parseFloat(btn.dataset.price),
      );
    }

    if (target.closest(".quantity-btn")) {
      const btn = target.closest(".quantity-btn");
      updateQuantity(btn.dataset.id, btn.dataset.action);
    }

    if (
      target.closest(".close-button") ||
      target.closest("#cart-continue-shopping") ||
      target.closest(".back-button")
    ) {
      showPage("page-home");
    }

    if (target.closest("#home-cart-button")) {
      renderCart();
      showPage("page-cart");
    }

    if (target.closest("#checkout-button")) {
      // 1. Vibration haptique pour confirmer le clic
      tg.HapticFeedback.notificationOccurred("warning");

      // 2. On passe directement à la page de confirmation sans popup native
      renderConfirmation();
    }

    if (target.closest("#confirmation-modify-order")) {
      showPage("page-cart");
    }

    if (target.closest("#confirm-order-button")) {
      const clientContactInput = document.getElementById("client-contact");
      const clientAddressInput = document.getElementById("client-address");
      const clientContact = clientContactInput
        ? clientContactInput.value.trim()
        : "";
      const clientAddress = clientAddressInput
        ? clientAddressInput.value.trim()
        : "";

      if (!clientContact) {
        tg.HapticFeedback.notificationOccurred("error");
        showNotification("❌ Renseigne ton contact avant de commander.");
        clientContactInput?.focus();
        return;
      }

      if (!clientAddress) {
        tg.HapticFeedback.notificationOccurred("error");
        showNotification("❌ Renseigne ton adresse avant de commander.");
        clientAddressInput?.focus();
        return;
      }

      // Numéro WhatsApp BuddyCoffee au format international (sans le + ni 00)
      const phoneNumber = "33746762060";

      let message = formatOrderMessage();

      // Nettoyage optionnel du message pour WhatsApp
      message = message.replace(/\*/g, "");

      const encodedMessage = encodeURIComponent(message);

      // Construction de l'URL WhatsApp
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

      // Ouverture du lien via l'API Telegram WebApp
      tg.openLink(whatsappUrl);
    }
  });

  function init() {
    setTimeout(() => {
      populateFilters();
      renderHomePage();
      updateCartCount();
      showPage("page-home");
    }, 1500);
  }

  init();
});
