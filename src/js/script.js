"use strict";

// Vendors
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

// Components
import {
  saveUtm,
  quiz,
  knowForm,
  modalForm,
  videoReviews,
} from "./components/";

window.addEventListener("DOMContentLoaded", () => {
  saveUtm();
  phoneMask.bindAll();
  mobileCheck();
  accordion(
    ".faq__list", // accordionParentSelector
    "faq__item-title", // accordionHeadClass
    ".faq__item", // accordionItemSelector
    "faq__item--active", // accordionActiveClass
    true, // openOneItem — открыт только один пункт
  );
  swiper();
  burger();
  modal();
  quiz();
  knowForm();
  modalForm();
  videoReviews();
});
