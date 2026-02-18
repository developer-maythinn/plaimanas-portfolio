const links = document.querySelectorAll(".menu-link");

links.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("open");
  });
});
