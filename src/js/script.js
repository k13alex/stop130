"use strict";

// Connecting vendors (plugins)
import "./_vendor";

// Functions
import {
  mobileCheck,
  accordion,
  swiper,
  burger,
  modal,
  phoneMask,
} from "./functions/";

// Маска телефона доступна inline-скриптам форм (hero, know)
window.UAPhoneMask = phoneMask;

window.addEventListener("DOMContentLoaded", () => {
  phoneMask.bindAll();
  mobileCheck();
  accordion(
    ".faq__list", // accordionParentSelector
    "faq__item-title", // accordionHeadClass
    ".faq__item", // accordionItemSelector
    "faq__item--active", // accordionActiveClass (будь-який клас для відкритого елемента)
    true, // openOneItem (true = відкритий тільки один пункт)
  );
  swiper();
  burger();
  modal();
});
