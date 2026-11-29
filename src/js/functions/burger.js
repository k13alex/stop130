import { disableScroll } from "./disable-scroll";
import { enableScroll } from "./enable-scroll";

export const burger = () => {
  const burger = document?.querySelector("[data-burger]"),
    menu = document?.querySelector("[data-menu]"),
    overlay = document?.querySelector("[data-overlay]");

  const closeMenu = () => {
    burger?.setAttribute("aria-expanded", "false");
    burger?.setAttribute("aria-label", "Відкрити меню");
    overlay?.setAttribute("data-overlay", "false");
    burger?.classList.remove("burger--active");
    menu?.classList.remove("menu--active");
  };

  burger?.addEventListener("click", () => {
    burger?.classList.toggle("burger--active");
    menu?.classList.toggle("menu--active");

    if (menu?.classList.contains("menu--active")) {
      burger?.setAttribute("aria-expanded", "true");
      burger?.setAttribute("aria-label", "Закрити меню");
      overlay?.setAttribute("data-overlay", "true");
    } else {
      closeMenu();
    }
  });

  overlay?.addEventListener("click", (e) => {
    if (e.target && e.target.hasAttribute("data-overlay")) {
      closeMenu();
    }
  });

  menu?.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-menu-item")) {
      closeMenu();
    }
  });

  // Клик вне меню и бургера
  document.addEventListener("click", (e) => {
    if (
      menu?.classList.contains("menu--active") &&
      !menu.contains(e.target) &&
      !burger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Закрытие при скролле
  window.addEventListener("scroll", () => {
    if (menu?.classList.contains("menu--active")) {
      closeMenu();
    }
  });

  // Дополнительно: закрытие по Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.classList.contains("menu--active")) {
      closeMenu();
    }
  });
};
