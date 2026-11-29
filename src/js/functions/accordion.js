export const accordion = (
  accordionParentSelector,
  accordionHeadClass,
  accordionItemSelector,
  accordionActiveClass,
  openOneItem = false,
) => {
  const accordionParent = document.querySelector(accordionParentSelector);

  if (accordionParent) {
    // Ініціалізація: відкриваємо перший елемент
    const firstItem = accordionParent.querySelector(accordionItemSelector);
    if (firstItem) {
      firstItem.classList.add(accordionActiveClass);
      const firstBody = firstItem.lastElementChild;
      firstBody.style.maxHeight = firstBody.scrollHeight + "px";
      firstBody.style.marginTop = "1rem";
    }

    accordionParent.addEventListener("click", (e) => {
      if (e.target.classList.contains(accordionHeadClass)) {
        if (openOneItem) {
          const accordionActiveItems = accordionParent.querySelectorAll(
            `.${accordionActiveClass}`,
          );

          if (accordionActiveItems.length > 0) {
            accordionActiveItems.forEach((item) => {
              item.classList.remove(accordionActiveClass);
              let accordionBody = item.lastElementChild;
              accordionBody.style.maxHeight = "";
              accordionBody.style.marginTop = "0rem";
            });
          }
        }

        let itemParent = e.target.closest(accordionItemSelector);
        let accordionBody = itemParent.lastElementChild;

        itemParent.classList.toggle(accordionActiveClass);

        if (accordionBody.style.maxHeight) {
          accordionBody.style.maxHeight = "";
          accordionBody.style.marginTop = "0rem";
        } else {
          accordionBody.style.maxHeight = accordionBody.scrollHeight + "px";
          accordionBody.style.marginTop = "1rem";
        }
      }
    });
  }
};
