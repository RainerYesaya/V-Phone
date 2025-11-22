function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

document.querySelector(".logo")?.addEventListener("click", function () {
  window.location.href = "index.html";
});
