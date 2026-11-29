import { phoneMask } from "../functions/phone-mask";
import { sendLead, setButtonLoading } from "./lead";

// Форма в модальном окне «Заповніть форму»
export const modalForm = () => {
  const form = document.querySelector("#modal-auth form");
  if (!form) return;

  const nameInput = form.querySelector("#modal-name");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const phone = phoneMask.validate("#modal-phone", "#modal-auth");
    if (!phone.valid) return;

    const restoreButton = setButtonLoading(submitBtn);
    try {
      await sendLead({
        source: "modal",
        name: nameInput.value.trim(),
        phone: phone.normalized,
      });
    } catch (err) {
      console.error(err);
      restoreButton();
    }
  });
};
