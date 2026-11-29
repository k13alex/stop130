// Выравнивает высоту слайдов по самому высокому
const equalizeHeight = (swiperInstance) => {
  const wrapper = swiperInstance.wrapperEl;
  wrapper.style.height = "";
  const maxHeight = Math.max(
    ...Array.from(swiperInstance.slides, (slide) => slide.offsetHeight),
  );
  wrapper.style.height = `${maxHeight}px`;
};

// Слайдер с пагинацией и стрелками, которые ищутся внутри своей секции,
// чтобы несколько слайдеров на странице не управляли друг другом
const initSectionSlider = (sectionSelector, swiperSelector) => {
  const section = document.querySelector(sectionSelector);
  const swiperEl = section?.querySelector(swiperSelector);
  if (!swiperEl) return null;

  return new Swiper(swiperEl, {
    loop: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 30,
    grabCursor: true,
    pagination: {
      el: section.querySelector(".swiper-pagination"),
      clickable: true,
    },
    navigation: {
      nextEl: section.querySelector(".swiper-button-next-custom"),
      prevEl: section.querySelector(".swiper-button-prev-custom"),
    },
    on: {
      init: equalizeHeight,
      resize: equalizeHeight,
    },
  });
};

export const swiper = () => {
  if (typeof Swiper === "undefined") return;

  const swiperWork = document.querySelector(".work__swiper");
  if (swiperWork) {
    new Swiper(swiperWork, {
      freeMode: true,
      slidesPerView: "auto",
      spaceBetween: 15,
      grabCursor: true,
      on: {
        init: equalizeHeight,
        resize: equalizeHeight,
      },
    });
  }

  initSectionSlider(".cases", ".swiper__cases");
  initSectionSlider(".reviews", ".swiper__reviews");
};
