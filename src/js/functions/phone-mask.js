// Маска украинского номера: +38 (0XX) XXX-XX-XX
// API совместим с прежним глобальным модулем: window.UAPhoneMask.bind / validate

const DIGITS_COUNT = 9; // код оператора (2) + номер (7) после «+38 (0»
const ERROR_TEXT = "Введіть коректний номер телефону";

// Достаёт 9 значащих цифр из любого ввода: «067…», «+38067…», «380…»
const getDigits = (value) => {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("380")) digits = digits.slice(3);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, DIGITS_COUNT);
};

const format = (digits) => {
  if (!digits) return "";
  let result = `+38 (0${digits.slice(0, 2)}`;
  if (digits.length > 2) result += `) ${digits.slice(2, 5)}`;
  if (digits.length > 5) result += `-${digits.slice(5, 7)}`;
  if (digits.length > 7) result += `-${digits.slice(7, 9)}`;
  return result;
};

const findInput = (inputSelector, formSelector) => {
  const scope = formSelector ? document.querySelector(formSelector) : document;
  return scope?.querySelector(inputSelector) ?? null;
};

const setError = (input, message) => {
  let error = input.parentElement.querySelector(".phone-error");
  if (!message) {
    error?.remove();
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    return;
  }
  if (!error) {
    error = document.createElement("div");
    error.className = "phone-error";
    error.setAttribute("role", "alert");
    input.parentElement.appendChild(error);
  }
  error.textContent = message;
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
};

const attach = (input) => {
  if (!input || input.dataset.phoneMask) return;
  input.dataset.phoneMask = "true";
  input.addEventListener("input", () => {
    input.value = format(getDigits(input.value));
    setError(input, "");
  });
};

export const phoneMask = {
  bind(inputSelector, formSelector) {
    attach(findInput(inputSelector, formSelector));
  },

  // Возвращает { valid, normalized }, где normalized — «+380XXXXXXXXX»
  validate(inputSelector, formSelector) {
    const input = findInput(inputSelector, formSelector);
    if (!input) return { valid: false, normalized: "" };

    const digits = getDigits(input.value);
    const valid = digits.length === DIGITS_COUNT;
    setError(input, valid ? "" : ERROR_TEXT);
    if (!valid) input.focus();

    return { valid, normalized: valid ? `+380${digits}` : "" };
  },

  // Маска на все поля type="tel" на странице
  bindAll() {
    document.querySelectorAll('input[type="tel"]').forEach(attach);
  },
};
