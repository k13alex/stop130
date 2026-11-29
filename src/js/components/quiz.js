import { phoneMask } from "../functions/phone-mask";
import { sendLead, setButtonLoading } from "./lead";

// Баллы за ответы (ключи = value радио-кнопок).
// RESET — ответ, после которого шансов нет независимо от остального.
const RESET = "reset";

const PROTOCOL_SCORE = {
  "До 30 днів": 95,
  "До 6 місяців": 65,
  "Більше року": 20,
  "Є судовий процес": 20,
};

const COURT_SCORE = {
  "Суд не відбувся": 0,
  "Так, справа розглядається": -5,
  "Так, програв першу інстанцію": -20,
  "Так, програв апеляцію": RESET,
};

const FINE_SCORE = {
  "Штраф не сплачений": 0,
  "Штраф сплачений": RESET,
};

const VERDICTS = [
  { min: 80, color: "green", text: "Високі шанси на захист" },
  { min: 50, color: "yellow", text: "Середні шанси" },
  { min: 1, color: "red", text: "Низькі шанси" },
  { min: 0, color: "red", text: "Шанси відсутні" },
];

const calcPercent = ({ protocol, court, fine }) => {
  const courtScore = COURT_SCORE[court] ?? 0;
  const fineScore = FINE_SCORE[fine] ?? 0;
  if (courtScore === RESET || fineScore === RESET) return 0;

  const score = (PROTOCOL_SCORE[protocol] ?? 0) + courtScore + fineScore;
  return Math.min(100, Math.max(0, score));
};

// Квиз в первом экране: 3 вопроса → процент шансов → контакты
export const quiz = () => {
  const form = document.getElementById("hero-deal-form");
  if (!form) return;

  const steps = Array.from(form.querySelectorAll(".hero-deal__step"));
  const percentEl = form.querySelector(".hero-deal__percent");
  const resultEl = form.querySelector(".hero-deal__result");
  const nameInput = form.querySelector("#user_name");
  const submitBtn = form.querySelector('button[type="submit"]');

  phoneMask.bind("#user_phone", "#hero-deal-form");

  const getAnswer = (name) =>
    form.querySelector(`input[name="${name}"]:checked`)?.value ?? "";

  const render = () => {
    const percent = calcPercent({
      protocol: getAnswer("protocol"),
      court: getAnswer("court"),
      fine: getAnswer("fine"),
    });
    const verdict = VERDICTS.find(({ min }) => percent >= min);

    percentEl.textContent = `${percent}%`;
    resultEl.textContent = verdict.text;
    [percentEl, resultEl].forEach((el) => {
      el.classList.remove("green", "yellow", "red");
      el.classList.add(verdict.color);
    });
  };

  const goToStep = (from, to) => {
    if (!steps[to]) return;
    steps[from].classList.remove("show");
    steps[to].classList.add("show");
  };

  form.addEventListener("change", (e) => {
    if (e.target.classList.contains("radio-input")) render();
  });

  form.addEventListener("click", (e) => {
    const step = e.target.closest(".hero-deal__step");
    if (!step) return;
    const index = steps.indexOf(step);

    if (e.target.closest(".next-btn")) goToStep(index, index + 1);
    if (e.target.closest(".prev-btn")) goToStep(index, index - 1);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const phone = phoneMask.validate("#user_phone", "#hero-deal-form");
    if (!phone.valid) return;

    const restoreButton = setButtonLoading(submitBtn);
    try {
      await sendLead({
        source: "quiz",
        protocol: getAnswer("protocol"),
        court: getAnswer("court"),
        fine: getAnswer("fine"),
        name: nameInput.value.trim(),
        phone: phone.normalized,
        percent: percentEl.textContent,
        result: resultEl.textContent,
      });
    } catch (err) {
      console.error(err);
      restoreButton();
    }
  });

  render();
};
