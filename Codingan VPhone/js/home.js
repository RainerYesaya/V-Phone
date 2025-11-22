import { promotionData, recommendedData } from "./data.js";

const promotionContainer = document.querySelector(".promotion-container");
const recommendedContainer = document.querySelector(".recommended-container");

promotionData.forEach((item) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-top">
      <span class="discount">${item.discount}</span>
      <div class="rating">
        <img src="images/star.svg" alt="star" />
        <span>${item.rating}</span>
        <span>(${item.numOfRating})</span>
      </div>
    </div>
    <div class="card-image">
      <img src="${item.image}" alt="${item.phoneName}">
    </div>
    <div class="card-content">
      <h3>${item.phoneName}</h3>
      <div class="prices">
        <span class="price">$${item.price}</span>
        <span class="promotion-price">$${item.promotionPrice}</span>
      </div>
      <a href="../product.html" class="buy-btn">Buy Now</a>
    </div>
  `;

  promotionContainer.appendChild(card);
});

recommendedData.forEach((item) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-top">
      <span class="discount">${item.discount}</span>
      <div class="rating">
        <img src="images/star.svg" alt="star" />
        <span>${item.rating}</span>
        <span>(${item.numOfRating})</span>
      </div>
    </div>
    <div class="card-image">
      <img src="${item.image}" alt="${item.phoneName}">
    </div>
    <div class="card-content">
      <h3>${item.phoneName}</h3>
      <div class="prices">
        <span class="price">$${item.price}</span>
        <span class="promotion-price">$${item.promotionPrice}</span>
      </div>
      <a href="../product.html" class="buy-btn">Buy Now</a>
    </div>
  `;

  recommendedContainer.appendChild(card);
});
