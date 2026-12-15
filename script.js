const menuItems = [
  {
    id: "nasi-ayam-bakar-hemat",
    name: "Nasi Ayam Bakar Hemat",
    description: ["Nasi", "Ayam bakar", "Oseng sayur pentol", "Mie goreng"],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 20000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Bakar Hemat.jpeg",
  },
  {
    id: "nasi-ayam-bakar-sambal-goreng-ati",
    name: "Nasi Ayam Bakar Sambal Goreng Ati",
    description: [
      "Nasi",
      "Ayam bakar",
      "Sambal goreng kentang ati",
      "Mie goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 20000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Bakar Sambal Goreng Ati.jpeg",
  },
  {
    id: "nasi-ayam-bakar-spesial",
    name: "Nasi Ayam Bakar Spesial",
    description: [
      "Nasi",
      "Ayam bakar",
      "Mie goreng",
      "Telur ceplok",
      "Sambal goreng kentang ati",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 24000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Bakar Spesial.jpeg",
  },
  {
    id: "nasi-ayam-bakar-telur",
    name: "Nasi Ayam Bakar Telur",
    description: ["Nasi", "Ayam bakar", "Telur ceplok", "Mie goreng"],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 20000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Bakar Telur.jpeg",
  },
  {
    id: "nasi-ayam-goreng-komplit",
    name: "Nasi Ayam Goreng Komplit",
    description: [
      "Nasi",
      "Sayur asem",
      "Ayam goreng",
      "Dadar jagung dan klotok",
      "Telur asin separuh",
      "Sambal",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 23000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Goreng Komplit.jpeg",
  },
  {
    id: "nasi-ayam-kari-spesial",
    name: "Nasi Ayam Kari Spesial",
    description: [
      "Nasi putih",
      "Ayam bumbu kari",
      "Bihun goreng",
      "Tumis buncis wortel",
      "Telur separuh dan sambal",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 21000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Kari Spesial.jpeg",
  },
  {
    id: "nasi-ayam-teriyaki",
    name: "Nasi Ayam Teriyaki",
    description: [
      "Nasi putih",
      "Oseng sayur pentol",
      "Telur puyuh bacem",
      "Ayam teriyaki",
      "Mie goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 23000,
    category: "nasi",
    image: "image/nasibox/Nasi Ayam Teriyaki.jpeg",
  },
  {
    id: "nasi-bumbu-ayam-kari",
    name: "Nasi Bumbu Ayam Kari",
    description: [
      "Nasi",
      "Tempe kotokan",
      "Oseng buncis wortel",
      "Ayam bumbu kari",
      "Mie goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 23000,
    category: "nasi",
    image: "image/nasibox/Nasi Bumbu Ayam Kari.jpeg",
  },
  {
    id: "nasi-sayur-asem-komplit",
    name: "Nasi Sayur Asem Komplit",
    description: [
      "Nasi putih",
      "Sayur asem",
      "Botok tahu tempe udang",
      "Telur balado",
      "Klotok",
      "Dadar jagung",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 24000,
    category: "nasi",
    image: "image/nasibox/Nasi Sayur Asem Komplit.jpeg",
  },
  {
    id: "nasi-sayur-asem-pepes-pindang",
    name: "Nasi Sayur Asem Pepes Pindang",
    description: [
      "Nasi sayur asem",
      "Pepes pindang",
      "Dadar jagung",
      "Sambal goreng udang tahu",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 23000,
    category: "nasi",
    image: "image/nasibox/Nasi Sayur Asem Pepes Pindang.jpeg",
  },
  {
    id: "nasi-ayam-kari-telur-bacem",
    name: "Nasi Ayam Kari Telur Bacem",
    description: [
      "Nasi",
      "Ayam bumbu kari",
      "Mie goreng",
      "Tumis buncis wortel",
      "Telur bacem separuh",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 21000,
    category: "nasi",
    image: "image/nasibox/Nasi ayam kari telur bacem.png",
  },
  {
    id: "nasi-ayam-lada-hitam",
    name: "Nasi Ayam Lada Hitam",
    description: [
      "Nasi putih",
      "Ayam lada hitam",
      "Telur balado",
      "Tumis sayur",
      "Mie goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 25000,
    category: "nasi",
    image: "image/nasibox/Nasi ayam lada hitam.jpeg",
  },
  {
    id: "nasi-rendang-daging-komplit",
    name: "Nasi Rendang Daging Komplit",
    description: [
      "Nasi",
      "Rendang daging",
      "Gulai nangka",
      "Telur asin separuh",
      "Tahu goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 25000,
    category: "nasi",
    image: "image/nasibox/Nasi rendang daging komplit.jpeg",
  },
  {
    id: "nasi-udang-krispi-lada-hitam",
    name: "Nasi Udang Krispi Lada Hitam",
    description: [
      "Nasi putih",
      "Udang crispy",
      "Telur balado",
      "Oseng sayur",
      "Mie goreng",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 25000,
    category: "nasi",
    image: "image/nasibox/Nasi udang krispi lada hitam.jpeg",
  },
  {
    id: "nasi-ayam-bakar-kecap",
    name: "Nasi Ayam Bakar Kecap",
    description: [
      "Nasi",
      "Ayam bakar kecap",
      "Tempe goreng",
      "Tahu bumbu",
      "Sambal dan lalapan",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 24000,
    category: "nasi",
    image: "image/nasibox/nasi ayam bakar kecap.jpeg",
  },
  {
    id: "nasi-ayam-bakar-urap-urap",
    name: "Nasi Ayam Bakar Urap Urap",
    description: [
      "Nasi",
      "Ayam bakar",
      "Tempe kotokan",
      "Urap-urap",
      "Telur bacem separuh",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 21000,
    category: "nasi",
    image: "image/nasibox/nasi ayam bakar urap urap.jpeg",
  },
  {
    id: "nasi-ayam-kari-udang",
    name: "Nasi Ayam Kari Udang",
    description: [
      "Nasi ayam bumbu kari",
      "Mie goreng",
      "Tumis udang buncis",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 21000,
    category: "nasi",
    image: "image/nasibox/nasi ayam kari udang.jpeg",
  },
  {
    id: "nasi-box-ayam-lapis-komplit",
    name: "Nasi Box Ayam Lapis Komplit",
    description: [
      "Nasi",
      "Ayam lapis",
      "Sambal goreng kentang ati",
      "Acar timun",
      "Telur bacem separuh",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 22000,
    category: "nasi",
    image: "image/nasibox/nasi box ayam lapis komplit.jpeg",
  },
  {
    id: "nasi-gudeg",
    name: "Nasi Gudeg",
    description: [
      "Nasi",
      "Ayam",
      "Telur",
      "Sambal goreng krecek",
      "Sayur tewel gudeg",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 27000,
    category: "nasi",
    image: "image/nasibox/nasi gudeg.jpeg",
  },
  {
    id: "nasi-ikan-bumbu-bali",
    name: "Nasi Ikan Bumbu Bali",
    description: [
      "Nasi",
      "Ikan bumbu Bali (bandeng/kuthuk)",
      "Mie goreng",
      "Oseng sayur pentol",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 21000,
    category: "nasi",
    image: "image/nasibox/nasi ikan bumbu bali.jpeg",
  },
  {
    id: "nasi-uduk-ayam-serundeng",
    name: "Nasi Uduk Ayam Serundeng",
    description: [
      "Nasi uduk",
      "Ayam goreng serundeng",
      "Bihun goreng",
      "Tahu tempe goreng",
      "Sambal",
    ],
    detail: "Daftar isi nasi box ini masih contoh dan bisa disesuaikan.",
    price: 24000,
    category: "nasi",
    image: "image/nasibox/nasi uduk ayam serundeng.jpeg",
  },
  {
    id: "snack-9k",
    name: "Snack Box Rp 9.000",
    description: ["Gethuk", "Pizza mini", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 9000,
    category: "snack",
    image: "image/snackbox/snack-box-9k.jpeg",
  },
  {
    id: "snack-9-7k-a",
    name: "Snack Box Rp 9.700 (Paket A)",
    description: ["Risoles", "Onde-Onde", "Klitik an", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 9700,
    category: "snack",
    image: "image/snackbox/snack-box-9.7k.jpeg",
  },
  {
    id: "snack-9-7k-b",
    name: "Snack Box Rp 9.700 (Paket B)",
    description: ["Risol sayur", "Kue thok", "Aqua Gelas", "Klitik an"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 9700,
    category: "snack",
    image: "image/snackbox/snack-box-9.7(2).jpeg",
  },
  {
    id: "snack-9-7k-c",
    name: "Snack Box Rp 9.700 (Paket C)",
    description: ["Donat meses coklat", "Tahu bakso", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 9700,
    category: "snack",
    image: "image/snackbox/snack-box-9.7(3).jpeg",
  },
  {
    id: "snack-9-5k",
    name: "Snack Box Rp 9.500",
    description: [
      "Risol sayur",
      "Roti cokelat",
      "Air mineral gelas",
      "Klitik an",
    ],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 9500,
    category: "snack",
    image: "image/snackbox/snack-box-9.5k.jpeg",
  },
  {
    id: "snack-8k-a",
    name: "Snack Box Rp 8.000",
    description: ["Kue talam abon", "Roti selai", "Cleo gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 8000,
    category: "snack",
    image: "image/snackbox/snack-box-8k.jpeg",
  },
  {
    id: "snack-8k-b",
    name: "Snack Box Rp 8.000 (Paket 2)",
    description: ["Gethuk", "Roti abon", "Cleo gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 8000,
    category: "snack",
    image: "image/snackbox/snack-box-8k(2).jpeg",
  },
  {
    id: "snack-8k-c",
    name: "Snack Box Rp 8.000 (Paket 3)",
    description: ["Bikang warna", "Martabak telur", "Cleo gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 8000,
    category: "snack",
    image: "image/snackbox/snack-box-8k(3).jpeg",
  },
  {
    id: "snack-8-2k",
    name: "Snack Box Rp 8.200",
    description: ["Pastel", "Pudding buah", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 8200,
    category: "snack",
    image: "image/snackbox/snack-box-8.2k.jpeg",
  },
  {
    id: "snack-15k",
    name: "Snack Box Rp 15.000",
    description: [
      "Risol sayur",
      "Kue thok",
      "Kue roll gulung",
      "Roll abon",
      "Aqua gelas",
    ],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 15000,
    category: "snack",
    image: "image/snackbox/snack-box-15k.jpeg",
  },
  {
    id: "snack-12-5k",
    name: "Snack Box Rp 12.500",
    description: [
      "Gethuk",
      "Lemper ayam",
      "Roti abon",
      "Klitik an",
      "Aqua gelas",
    ],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 12500,
    category: "snack",
    image: "image/snackbox/snack-box-12.5k.jpeg",
  },
  {
    id: "snack-11-2k-a",
    name: "Snack Box Rp 11.200 (Paket A)",
    description: ["Pastel", "Bikang pandan", "Putu tegal", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 11200,
    category: "snack",
    image: "image/snackbox/snack-box-11.2k.jpeg",
  },
  {
    id: "snack-11-2k-b",
    name: "Snack Box Rp 11.200 (Paket B)",
    description: ["Pukis", "Lemper ayam", "Aqua gelas", "Onde-onde"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 11200,
    category: "snack",
    image: "image/snackbox/snack-box-11.2k(2).jpeg",
  },
  {
    id: "snack-10k",
    name: "Snack Box Rp 10.000",
    description: ["Lemper ayam", "Roti cokelat", "Kacang asin", "Aqua gelas"],
    detail:
      "Isi snack box ini masih berupa daftar contoh dan bisa disesuaikan.",
    price: 10000,
    category: "snack",
    image: "image/snackbox/snack-box-10k.jpeg",
  },
];

const menuList = document.querySelector("#menu-list");
const menuCards = new Map();
const searchInput = document.querySelector("#menu-search");
const categoryButtons = document.querySelectorAll(".category");
const sortButton = document.querySelector(".sort-button");
const sortMenu = document.querySelector(".sort-menu");
const sortButtons = document.querySelectorAll(".sort-menu button");
const cartButton = document.querySelector(".cart-button");
const cartCount = document.querySelector("#cart-count");
const cartSummary = document.querySelector("#cart-summary");
const cartSummaryCount = document.querySelector("#cart-summary-count");
const cartSummaryTotal = document.querySelector("#cart-summary-total");
const cartSheet = document.querySelector("#cart-sheet");
const cartItemsContainer = document.querySelector("#cart-items");
const cartSheetTotal = document.querySelector("#cart-sheet-total");
const cartSheetCloseButton = document.querySelector(".cart-sheet-close");
const checkoutButton = document.querySelector("#checkout-button");
const productSheet = document.querySelector("#product-sheet");
const sheetContent = document.querySelector("#sheet-content");
const sheetCloseButton = document.querySelector(".sheet-close");
const CART_STORAGE_KEY = "kusumaWijayaCart";

let activeCategory = "all";
let activeSort = "default";
let cart = loadCart();
let selectedProduct = null;
let selectedQuantity = 1;
let lastFocusedElement = null;
let lastCartFocusElement = null;
let emptyState;

function formatRupiah(price) {
  return `Rp ${price.toLocaleString("id-ID")}`;
}

function getDescriptionText(item) {
  return Array.isArray(item.description)
    ? item.description.join(" ")
    : item.description;
}

function renderDescription(item, className) {
  if (Array.isArray(item.description)) {
    const listItems = item.description
      .map((line) => `<li>${line}</li>`)
      .join("");
    return `<ul class="${className} product-description-list">${listItems}</ul>`;
  }
  return `<p class="${className}">${item.description}</p>`;
}

function createMenuCard(item) {
  const card = document.createElement("article");
  card.className = `menu-card${Array.isArray(item.description) ? " has-list" : ""}${item.name.startsWith("Snack Box Rp ") ? " has-price-title" : ""}`;
  card.dataset.id = item.id;
  card.dataset.category = item.category;
  card.dataset.price = item.price;
  card.tabIndex = 0;
  card.setAttribute("aria-label", `Lihat detail ${item.name}`);
  card.innerHTML = `
    <div class="product-image">
      ${item.image ? `<img src="${item.image}" alt="Foto ${item.name}" loading="lazy" decoding="async" />` : ""}
    </div>
    <div class="product-content">
      <h2 class="product-title">${item.name}</h2>
      ${renderDescription(item, "product-description")}
      <strong class="product-price">${formatRupiah(item.price)}</strong>
      <button class="add-button" type="button" data-id="${item.id}" aria-label="Tambah ${item.name}">+</button>
    </div>
  `;
  return card;
}

function getVisibleItems() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let items = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      getDescriptionText(item).toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (activeSort === "highest") {
    items = [...items].sort((a, b) => b.price - a.price);
  } else if (activeSort === "lowest") {
    items = [...items].sort((a, b) => a.price - b.price);
  }

  return items;
}

function loadCart() {
  let serializedCart;
  try {
    serializedCart = localStorage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    if (error instanceof DOMException) {
      window.alert("Browser tidak mengizinkan akses ke penyimpanan keranjang.");
      return [];
    }
    throw error;
  }

  if (!serializedCart) return [];

  let savedCart;
  try {
    savedCart = JSON.parse(serializedCart);
  } catch (error) {
    if (error instanceof SyntaxError) {
      window.alert("Data keranjang tersimpan tidak dapat dibaca.");
      return [];
    }
    throw error;
  }

  if (!Array.isArray(savedCart)) {
    window.alert("Format data keranjang tersimpan tidak valid.");
    return [];
  }

  return savedCart.reduce((validCart, entry) => {
    const item = menuItems.find(
      (product) => String(product.id) === String(entry.id),
    );
    const quantity = Number(entry.quantity);
    if (item && Number.isSafeInteger(quantity) && quantity > 0) {
      validCart.push({ id: String(item.id), quantity });
    }
    return validCart;
  }, []);
}

function saveCart(nextCart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
  } catch (error) {
    if (error instanceof DOMException) {
      window.alert("Keranjang tidak dapat disimpan di browser ini.");
      return false;
    }
    throw error;
  }
  return true;
}

function getCartLines() {
  return cart.map((entry) => {
    const item = menuItems.find(
      (product) => String(product.id) === String(entry.id),
    );
    return {
      item,
      quantity: entry.quantity,
      total: item.price * entry.quantity,
    };
  });
}

function getCartTotal() {
  return getCartLines().reduce((total, line) => total + line.total, 0);
}

function renderCartSummary() {
  const quantity = cart.reduce((total, entry) => total + entry.quantity, 0);
  const total = getCartTotal();
  cartCount.textContent = quantity;
  cartCount.hidden = quantity === 0;
  cartSummary.hidden = quantity === 0;
  cartSummaryCount.textContent = quantity;
  cartSummaryTotal.textContent = formatRupiah(total);
  document.body.classList.toggle("has-cart", quantity > 0);
}

function updateCart(nextCart) {
  if (!saveCart(nextCart)) return;
  cart = nextCart;
  renderCartSummary();
  if (!cartSheet.hidden) renderCartSheet();
}

function addToCart(productId, quantity) {
  const normalizedId = String(productId);
  const existing = cart.find((entry) => String(entry.id) === normalizedId);
  const nextCart = existing
    ? cart.map((entry) =>
        String(entry.id) === normalizedId
          ? { ...entry, quantity: entry.quantity + quantity }
          : entry,
      )
    : [...cart, { id: normalizedId, quantity }];
  updateCart(nextCart);
}

function setCartItemQuantity(productId, quantity) {
  if (quantity <= 0) {
    updateCart(cart.filter((entry) => String(entry.id) !== String(productId)));
    return;
  }

  updateCart(
    cart.map((entry) =>
      String(entry.id) === String(productId) ? { ...entry, quantity } : entry,
    ),
  );
}

function createCheckoutUrl(lines, total) {
  const orderDetails = lines.map(({ item, quantity, total: lineTotal }) => {
    const contents = Array.isArray(item.description)
      ? item.description.map((content) => `  - ${content}`).join("\n")
      : `  Isi: ${item.description}`;
    return [
      `- ${item.name} x${quantity}`,
      `  Harga satuan: ${formatRupiah(item.price)}`,
      `  Subtotal: ${formatRupiah(lineTotal)}`,
      contents,
    ].join("\n");
  });
  const message = [
    "Halo Kusuma Wijaya Catering, saya ingin memesan:",
    "",
    ...orderDetails,
    "",
    `Total pesanan: ${formatRupiah(total)}`,
    "Mohon konfirmasi pesanan dan ongkir. Terima kasih.",
  ].join("\n");

  return `https://wa.me/6282337572589?text=${encodeURIComponent(message)}`;
}

function renderCartSheet() {
  const lines = getCartLines();
  const total = getCartTotal();
  cartSheetTotal.textContent = formatRupiah(total);

  if (lines.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty">Keranjang masih kosong.</p>';
    checkoutButton.classList.add("is-disabled");
    checkoutButton.setAttribute("aria-disabled", "true");
    checkoutButton.tabIndex = -1;
    checkoutButton.href = "#";
    return;
  }

  cartItemsContainer.innerHTML = lines
    .map(
      ({ item, quantity, total: lineTotal }) => `
    <article class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-image">
          ${item.image ? `<img src="${item.image}" alt="" loading="lazy" decoding="async" />` : ""}
        </div>
        <div class="cart-item-copy">
          <h3>${item.name}</h3>
          <p>${formatRupiah(item.price)} / item</p>
          ${renderDescription(item, "cart-item-description")}
        </div>
      </div>
      <div class="cart-item-actions">
        <div class="cart-quantity">
          <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Kurangi ${item.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Tambah ${item.name}">+</button>
        </div>
        <strong>${formatRupiah(lineTotal)}</strong>
        <button class="cart-remove" type="button" data-cart-action="remove" data-id="${item.id}">Hapus</button>
      </div>
    </article>
  `,
    )
    .join("");

  checkoutButton.classList.remove("is-disabled");
  checkoutButton.setAttribute("aria-disabled", "false");
  checkoutButton.tabIndex = 0;
  checkoutButton.href = createCheckoutUrl(lines, total);
}

function openCartSheet() {
  lastCartFocusElement = document.activeElement;
  renderCartSheet();
  cartSheet.hidden = false;
  document.body.classList.add("sheet-open");
  cartSheetCloseButton.focus();
}

function closeCartSheet() {
  if (cartSheet.hidden) return;
  cartSheet.hidden = true;
  document.body.classList.remove("sheet-open");
  if (lastCartFocusElement instanceof HTMLElement) {
    (lastCartFocusElement.hidden ? cartButton : lastCartFocusElement).focus();
  }
}

function openProductSheet(item) {
  selectedProduct = item;
  selectedQuantity = 1;
  lastFocusedElement = document.activeElement;
  sheetContent.innerHTML = `
    <div class="sheet-product${Array.isArray(item.description) ? " has-list" : ""}">
      <div class="sheet-image">
        ${item.image ? `<img src="${item.image}" alt="Foto ${item.name}" loading="lazy" decoding="async" />` : ""}
      </div>
      <div class="sheet-product-info">
        <h2 id="sheet-title">${item.name}</h2>
        ${renderDescription(item, "sheet-product-description")}
        <strong>${formatRupiah(item.price)}</strong>
      </div>
    </div>
    <div class="sheet-divider"></div>
    <div class="sheet-quantity-row">
      <strong class="sheet-section-title">
        <span aria-hidden="true">♜</span> Pilih Jumlah
      </strong>
      <div class="quantity-control">
        <button type="button" data-quantity="decrease" aria-label="Kurangi jumlah" disabled>−</button>
        <output>${selectedQuantity}</output>
        <button type="button" data-quantity="increase" aria-label="Tambah jumlah">+</button>
      </div>
    </div>
    <div class="sheet-divider"></div>
    <div class="sheet-detail">
      <strong class="sheet-section-title">
        <span aria-hidden="true">ⓘ</span> Detail Produk
      </strong>
      <p>${item.detail}</p>
    </div>
    <button class="sheet-add-button" type="button">
      <span class="sheet-add-label">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 7H6.2M9 20h.01M18 20h.01" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
        Tambah ke Keranjang
      </span>
      <strong>${formatRupiah(item.price)}</strong>
    </button>
  `;
  productSheet.hidden = false;
  document.body.classList.add("sheet-open");
  sheetCloseButton.focus();
}

function closeProductSheet() {
  if (productSheet.hidden) return;
  productSheet.hidden = true;
  document.body.classList.remove("sheet-open");
  selectedProduct = null;
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

function renderMenu() {
  if (menuCards.size === 0) {
    const cards = menuItems.map((item) => {
      const card = createMenuCard(item);
      menuCards.set(String(item.id), card);
      return card;
    });
    emptyState = document.createElement("div");
    emptyState.className = "empty-state hidden";
    emptyState.textContent = "Menu tidak ditemukan.";
    menuList.append(...cards, emptyState);
  }

  const items = getVisibleItems();
  const visibleIds = new Set(items.map((item) => String(item.id)));

  menuCards.forEach((card, id) => {
    card.classList.toggle("hidden", !visibleIds.has(id));
  });
  emptyState.classList.toggle("hidden", items.length > 0);

  if (items.length === 0) return;

  const currentOrder = Array.from(
    menuList.querySelectorAll(".menu-card:not(.hidden)"),
    (card) => card.dataset.id,
  );
  const nextOrder = items.map((item) => String(item.id));
  const orderChanged = nextOrder.some(
    (id, index) => id !== currentOrder[index],
  );

  if (orderChanged) {
    items.forEach((item) => {
      menuList.append(menuCards.get(String(item.id)));
    });
  }

}

menuList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const addButton = event.target.closest(".add-button");
  if (addButton) {
    addToCart(addButton.dataset.id, 1);
    addButton.textContent = "✓";
    setTimeout(() => {
      addButton.textContent = "+";
    }, 700);
    return;
  }

  const card = event.target.closest(".menu-card");
  if (!card || card.classList.contains("hidden")) return;
  const item = menuItems.find(
    (product) => String(product.id) === card.dataset.id,
  );
  if (item) openProductSheet(item);
});

menuList.addEventListener("keydown", (event) => {
  if (
    !(event.target instanceof Element) ||
    event.target !== event.target.closest(".menu-card") ||
    (event.key !== "Enter" && event.key !== " ")
  ) {
    return;
  }

  const card = event.target;
  if (card.classList.contains("hidden")) return;
  event.preventDefault();
  const item = menuItems.find(
    (product) => String(product.id) === card.dataset.id,
  );
  if (item) openProductSheet(item);
});

sheetContent.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    selectedQuantity = Math.max(
      1,
      selectedQuantity +
        (quantityButton.dataset.quantity === "increase" ? 1 : -1),
    );
    sheetContent.querySelector(".quantity-control output").textContent =
      selectedQuantity;
    sheetContent.querySelector('[data-quantity="decrease"]').disabled =
      selectedQuantity === 1;
    return;
  }

  if (event.target.closest(".sheet-add-button") && selectedProduct) {
    addToCart(selectedProduct.id, selectedQuantity);
    closeProductSheet();
  }
});

cartItemsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const productId = button.dataset.id;
  const entry = cart.find((item) => String(item.id) === productId);
  if (!entry) return;

  if (button.dataset.cartAction === "increase") {
    setCartItemQuantity(productId, entry.quantity + 1);
  } else if (button.dataset.cartAction === "decrease") {
    setCartItemQuantity(productId, entry.quantity - 1);
  } else if (button.dataset.cartAction === "remove") {
    setCartItemQuantity(productId, 0);
  }
});

sheetCloseButton.addEventListener("click", closeProductSheet);
cartSheetCloseButton.addEventListener("click", closeCartSheet);
cartButton.addEventListener("click", openCartSheet);
cartSummary.addEventListener("click", openCartSheet);

productSheet.addEventListener("click", (event) => {
  if (event.target === productSheet) closeProductSheet();
});

cartSheet.addEventListener("click", (event) => {
  if (event.target === cartSheet) closeCartSheet();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProductSheet();
    closeCartSheet();
  }
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

sortButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = sortMenu.classList.toggle("open");
  sortButton.setAttribute("aria-expanded", String(isOpen));
});

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sortButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeSort = button.dataset.sort;
    sortMenu.classList.remove("open");
    sortButton.setAttribute("aria-expanded", "false");
    renderMenu();
  });
});

document.addEventListener("click", (event) => {
  if (!sortMenu.contains(event.target) && !sortButton.contains(event.target)) {
    sortMenu.classList.remove("open");
    sortButton.setAttribute("aria-expanded", "false");
  }
});

renderMenu();
renderCartSummary();
