export const modal = () => {
  function openModal(modal) {
    if (modal) {
      document.body.style.paddingRight = `10px`;
      modal.classList.add("show");
      document.body.classList.add("no-scroll");
    }
  }

  function closeModal(modal) {
    if (modal) {
      document.body.style.paddingRight = "";
      modal.classList.remove("show");
      document.body.classList.remove("no-scroll");
    }
  }

  // Открытие модалки
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-modal-target]");
    if (trigger) {
      const modalSelector = trigger.getAttribute("data-modal-target");
      const modal = document.querySelector(modalSelector);
      openModal(modal);
    }
  });

  // Закрытие модалки по кнопке или клику вне контента
  document.addEventListener("click", (event) => {
    // Закрытие по кнопке
    if (event.target.hasAttribute("data-close-button")) {
      const modal = event.target.closest(".modal");
      closeModal(modal);
    }

    // Закрытие по фону
    const modal = event.target.closest(".modal");
    const isContent = event.target.closest("[data-modal-content]");
    if (modal && !isContent) {
      closeModal(modal);
    }
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.show").forEach((modal) => {
        closeModal(modal);
      });
    }
  });

  {
    /* 
      data-modal-target="#modal-auth"  --trigger
    
      <div id="modal-auth" class="modal modal-auth">
        <div class="modal__wrapper">
          <div data-modal-content class="modal__content modal-auth__content">
            <button
              class="modal__close"
              data-close-button
              aria-label="Close modal window"
            ></button>
            
          </div>
        </div>
      </div> 
      */
  }
};
