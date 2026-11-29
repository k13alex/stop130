// Видеоотзывы с ленивой загрузкой: сначала обложка YouTube,
// iframe с плеером создаётся только по клику — страница не грузит 11 плееров сразу.
// ID ролика задаётся в data-video-id; без него карточка остаётся заглушкой.
export const videoReviews = () => {
  document.querySelectorAll(".video-reviews__card").forEach((card) => {
    const { videoId } = card.dataset;
    if (!videoId) return;

    const preview = card.querySelector(".video-reviews__preview");
    if (preview) {
      const img = document.createElement("img");
      img.src = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      img.loading = "lazy";
      img.alt = "Обкладинка відеовідгуку";
      // У части роликов нет HD-обложки — берём обычную
      img.addEventListener(
        "error",
        () => {
          img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        },
        { once: true },
      );
      preview.append(img);
    }

    card.addEventListener(
      "click",
      () => {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        iframe.title = "Відеовідгук";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        card.replaceChildren(iframe);
      },
      { once: true },
    );
  });
};
