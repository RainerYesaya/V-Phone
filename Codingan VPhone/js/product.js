import { productData } from "./data.js";

// Render filter radio
const filterContainer = document.querySelector(".product-filter");
const gridContainer = document.querySelector(".product-grid");

function renderProducts(type) {
  const filtered = productData.filter((item) => item.type === type);
  gridContainer.innerHTML = filtered
    .map(
      (item) => `
      <div class="product-card">
        <img class="phone-img" src="${item.image}" alt="${item.phoneName}" style="width:100%;max-width:160px;height:140px;object-fit:cover;border-radius:10px;margin-bottom:10px;" />
        <div class="phone-name" style="font-weight:700;font-size:1.08rem;margin-bottom:4px;">${item.phoneName}</div>
        <div class="phone-desc" style="color:#666;font-size:0.97rem;margin-bottom:6px;">${item.color} (${item.storage})</div>
        <div class="phone-price" style="color:#2596be;font-weight:600;font-size:1.07rem;margin-bottom:10px;">$${item.price}</div>
        <button class="buy-btn" style="background:#2596be;color:#fff;border:none;border-radius:8px;padding:7px 18px;font-weight:600;cursor:pointer;">Buy Now</button>
      </div>
    `
    )
    .join("");
}

// Event listener radio
filterContainer.addEventListener("change", (e) => {
  if (e.target.name === "productType") {
    renderProducts(e.target.value);
  }
});

// Buy button alert
gridContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("buy-btn")) {
    alert("Barang ini habis!");
  }
});

// Initial render
renderProducts("camera");
