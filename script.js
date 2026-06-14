const WHATSAPP_NUMBER = "6281234567890";

const products = [
  {
    name: "PawMeal Kitten Salmon",
    category: "kucing",
    price: "Rp 82.000",
    description: "Dry food tinggi protein untuk anak kucing aktif dengan omega untuk bulu sehat.",
    badge: "Best seller",
    icon: "🐱"
  },
  {
    name: "Happy Tail Dog Treat",
    category: "anjing",
    price: "Rp 45.000",
    description: "Snack latihan rendah garam dengan tekstur lembut untuk anjing semua ukuran.",
    badge: "Training snack",
    icon: "🐶"
  },
  {
    name: "CleanPaw Pasir Tofu",
    category: "kucing",
    price: "Rp 68.000",
    description: "Pasir tofu wangi natural, mudah menggumpal, dan lebih ramah lingkungan.",
    badge: "Eco choice",
    icon: "🐾"
  },
  {
    name: "AquaBites Color Fish",
    category: "ikan",
    price: "Rp 29.000",
    description: "Pakan ikan hias untuk warna lebih cerah dan air akuarium tetap bersih.",
    badge: "Warna cerah",
    icon: "🐠"
  },
  {
    name: "ChirpMix Premium Seed",
    category: "burung",
    price: "Rp 35.000",
    description: "Campuran bijian pilihan dengan vitamin untuk burung kicau harian.",
    badge: "Vitamin plus",
    icon: "🐦"
  },
  {
    name: "FreshFur Gentle Shampoo",
    category: "grooming",
    price: "Rp 55.000",
    description: "Shampoo lembut aroma oatmeal untuk kulit sensitif kucing dan anjing.",
    badge: "Kulit sensitif",
    icon: "🫧"
  }
];

const buildWhatsAppUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const normalizeText = (value) => value.trim().toLowerCase();

const createProductCard = (product) => {
  const article = document.createElement("article");
  article.className = "product-card";
  article.dataset.category = product.category;

  article.innerHTML = `
    <div class="product-top">
      <div class="product-icon" aria-hidden="true">${product.icon}</div>
      <span class="badge">${product.badge}</span>
    </div>
    <div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
    </div>
    <div class="price">${product.price}</div>
    <a class="button button-primary" href="${buildWhatsAppUrl(`Halo PawMart, saya ingin order ${product.name} (${product.price}). Mohon info stok dan pengirimannya.`)}" target="_blank" rel="noopener" aria-label="Order ${product.name} via WhatsApp">Order via WhatsApp</a>
  `;

  return article;
};

const initProducts = () => {
  const grid = document.querySelector("#product-grid");
  const searchInput = document.querySelector("#product-search");
  const categoryFilter = document.querySelector("#category-filter");
  const emptyState = document.querySelector("#empty-state");
  const resultSummary = document.querySelector("#result-summary");

  if (!grid || !searchInput || !categoryFilter || !emptyState || !resultSummary) return;

  const renderProducts = () => {
    const query = normalizeText(searchInput.value);
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter((product) => {
      const searchableText = normalizeText(`${product.name} ${product.category} ${product.description} ${product.badge}`);
      const matchesSearch = searchableText.includes(query);
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    grid.innerHTML = "";
    filteredProducts.forEach((product) => grid.appendChild(createProductCard(product)));

    emptyState.hidden = filteredProducts.length > 0;
    resultSummary.textContent = `${filteredProducts.length} dari ${products.length} produk ditampilkan`;
  };

  searchInput.addEventListener("input", renderProducts);
  categoryFilter.addEventListener("change", renderProducts);
  renderProducts();
};

const initNavigation = () => {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#nav-menu");

  if (!toggle || !menu) return;

  const setMenuState = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    menu.classList.toggle("is-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 861px)").matches) {
      setMenuState(false);
    }
  });
};

const initWhatsAppLinks = () => {
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    const message = link.dataset.message || "Halo PawMart, saya ingin order produk.";
    link.href = buildWhatsAppUrl(message);
  });
};

const initPawMart = () => {
  initNavigation();
  initWhatsAppLinks();
  initProducts();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPawMart);
} else {
  initPawMart();
}
