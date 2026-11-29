import { phoneMask } from "../functions/phone-mask";
import { sendLead, setButtonLoading } from "./lead";

const validate = ({ protocol, court, fine }) => {
  if (!protocol) return "Вкажіть дату складання протоколу.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(protocol)) return "Невірний формат дати.";
  if (!court) return "Вкажіть, чи був суд у вашій справі.";
  if (!fine) return "Вкажіть, чи сплачений штраф.";
  return null;
};

// Анкета «Дізнайтесь, чи є шанси»: дата протоколу, «Так/Ні», телефон
export const knowForm = () => {
  const form = document.getElementById("know-form");
  if (!form) return;

  const errorBox = document.querySelector(".know__error");
  const submitBtn = form.querySelector(".know-form__btn");
  const phoneInput = form.querySelector('input[name="phone"]');

  const showError = (message) => {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.style.display = "block";
    errorBox.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const clearError = () => {
    if (!errorBox) return;
    errorBox.textContent = "";
    errorBox.style.display = "none";
  };

  // Кнопки «Так / Ні» записывают выбор в скрытое поле своей группы
  form.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-value]");
    if (!button) return;
    const item = button.closest(".know-form__item");

    item
      .querySelectorAll("button[data-value]")
      .forEach((b) => b.classList.toggle("active", b === button));
    item.querySelector('input[type="hidden"]').value = button.dataset.value;
    clearError();
  });

  form.addEventListener("input", clearError);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();

    const values = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, value.trim()]),
    );

    const error = validate(values);
    if (error) {
      showError(error);
      return;
    }

    // Телефон необязателен, но если введён — должен быть полным
    if (phoneInput.value) {
      const phone = phoneMask.validate('input[name="phone"]', "#know-form");
      if (!phone.valid) return;
      values.phone = phone.normalized;
    }

    const restoreButton = setButtonLoading(submitBtn);
    try {
      await sendLead({ source: "know-form", ...values });
    } catch (err) {
      console.error(err);
      showError(`Сталася помилка при відправці. ${err.message}`);
      restoreButton();
    }
  });
};
