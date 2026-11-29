// Общая отправка заявки для всех форм лендинга

const ENDPOINT = "/api/lead";
const THANK_PAGE = "thank.html";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

// На GitHub Pages бэкенда нет — формы работают в демо-режиме
const isDemo = () => location.hostname.endsWith("github.io");

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // приватный режим / заблокированное хранилище — просто пропускаем
    }
  },
};

// Запоминает UTM-метки из адресной строки, чтобы отправить их с заявкой
export const saveUtm = () => {
  const params = new URLSearchParams(location.search);
  UTM_KEYS.forEach((key) => {
    if (params.has(key)) storage.set(key, params.get(key));
  });
};

const collectUtm = () =>
  UTM_KEYS.reduce((acc, key) => {
    const value = storage.get(key);
    if (value) acc[key] = value;
    return acc;
  }, {});

const trackLead = () => {
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { event_category: "form" });
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead");
  }
};

// Отправляет заявку и переводит на страницу «Спасибо».
// При ошибке сервера бросает исключение — форма сама решает, как его показать.
export const sendLead = async (data) => {
  const payload = { ...data, ...collectUtm() };

  if (isDemo()) {
    location.href = THANK_PAGE;
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`);
  }

  trackLead();
  location.href = THANK_PAGE;
};

// Блокирует кнопку на время отправки и возвращает функцию для разблокировки
export const setButtonLoading = (button, text = "Відправляємо...") => {
  if (!button) return () => {};
  const original = button.innerHTML;
  button.disabled = true;
  button.textContent = text;
  return () => {
    button.disabled = false;
    button.innerHTML = original;
  };
};
