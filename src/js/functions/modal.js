// Модальные окна.
// Триггер: любой элемент с data-modal-target="#id-модалки".
// Закрытие: кнопка [data-close-button], клик по фону, Esc.
export const modal = () => {
  let lastTrigger = null;

  const openModal = (modalEl, trigger) => {
    if (!modalEl) return;
    lastTrigger = trigger;

    // Компенсируем исчезающий скроллбар, чтобы страница не «прыгала»
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.body.classList.add("no-scroll");

    modalEl.classList.add("show");
    modalEl.setAttribute("aria-hidden", "false");

    // Фокус на первое поле — сразу можно печатать
    const firstField =
      modalEl.querySelector("input") ?? modalEl.querySelector("button");
    setTimeout(() => firstField?.focus(), 100);
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    document.body.style.paddingRight = "";
    document.body.classList.remove("no-scroll");

    modalEl.classList.remove("show");
    modalEl.setAttribute("aria-hidden", "true");

    lastTrigger?.focus();
    lastTrigger = null;
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-modal-target]");
    if (trigger) {
      event.preventDefault();
      openModal(
        document.querySelector(trigger.dataset.modalTarget),
        trigger,
      );
      return;
    }

    const modalEl = event.target.closest(".modal");
    if (!modalEl) return;

    const isCloseButton = event.target.closest("[data-close-button]");
    const isOutsideContent = !event.target.closest("[data-modal-content]");
    if (isCloseButton || isOutsideContent) closeModal(modalEl);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.show").forEach(closeModal);
    }
  });
};
