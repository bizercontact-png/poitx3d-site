import "./home.css";

const menuButton = document.querySelector<HTMLButtonElement>("#menu-toggle");
const navigation = document.querySelector<HTMLElement>("#site-nav");
const year = document.querySelector<HTMLElement>("#year");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("is-open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navigation?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

if (year) year.textContent = String(new Date().getFullYear());
