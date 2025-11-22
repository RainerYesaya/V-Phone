import { programData } from "./data.js";

const programContainer = document.querySelector(".program-container");

programContainer.innerHTML = programData
  .map(
    (program) => `
    <div class="program-card">
      <img class="program-img" src="${program.image}" alt="${program.name}" />
      <div class="program-title">${program.name}</div>
      <div class="program-desc">${program.description}</div>
      <div class="program-date">${program.from} &ndash; ${program.end}</div>
      <button class="learn-more-btn">Learn More</button>
    </div>
  `
  )
  .join("");

programContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("learn-more-btn")) {
    alert("Program ini sudah terisi penuh!");
  }
});
