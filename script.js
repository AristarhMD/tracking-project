const menuIcon = document.querySelector(".menu-icon");
const hiddenMenu = document.querySelector(".menu");

menuIcon.addEventListener("click", () => {
  hiddenMenu.classList.toggle("show");

  hiddenMenu.classList.contains("show")
    ? (menuIcon.src = "images/icon-close.svg")
    : (menuIcon.src = "images/icon-hamburger.svg");
});
