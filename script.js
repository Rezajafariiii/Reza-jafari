const form = document.querySelector("#fitness-form");
const workoutGrid = document.querySelector("#workout-grid");

const workoutPlans = {
  beginner: [
    { day: "شنبه", type: "تمام بدن", exercises: ["اسکوات با وزن بدن · ۳×۱۰", "شنا روی دیوار · ۳×۸", "پل باسن · ۳×۱۲"] },
    { day: "یکشنبه", rest: true, description: "استراحت یا ۲۰ دقیقه پیاده‌روی آرام" },
    { day: "دوشنبه", type: "تمام بدن", exercises: ["لانج ثابت · ۳×۸ هر پا", "پارویی با کش · ۳×۱۰", "پلانک · ۳×۲۰ ثانیه"] },
    { day: "سه‌شنبه", rest: true, description: "ریکاوری، آب کافی و خواب خوب" },
    { day: "چهارشنبه", type: "تمام بدن", exercises: ["اسکوات · ۳×۱۰", "شنا روی دیوار · ۳×۸", "ددباگ · ۳×۸ هر سمت"] },
    { day: "پنجشنبه", rest: true, description: "پیاده‌روی سبک یا حرکات کششی" },
    { day: "جمعه", rest: true, description: "استراحت و آماده‌شدن برای هفته بعد" }
  ],
  strength: [
    { day: "شنبه", type: "بالاتنه", exercises: ["پرس سینه · ۳×۸–۱۲", "پارویی دمبل · ۳×۸–۱۲", "پرس سرشانه · ۳×۱۰"] },
    { day: "یکشنبه", type: "پایین‌تنه", exercises: ["اسکوات · ۳×۸–۱۲", "ددلیفت رومانیایی · ۳×۱۰", "ساق پا · ۳×۱۲"] },
    { day: "دوشنبه", rest: true, description: "استراحت یا پیاده‌روی سبک" },
    { day: "سه‌شنبه", type: "بالاتنه", exercises: ["لت‌پول‌داون · ۳×۱۰", "پرس بالا سینه · ۳×۱۰", "جلو بازو · ۲×۱۲"] },
    { day: "چهارشنبه", rest: true, description: "ریکاوری و خواب کافی" },
    { day: "پنجشنبه", type: "پایین‌تنه", exercises: ["پرس پا · ۳×۱۰", "هیپ‌هینج · ۳×۱۰", "کرانچ · ۳×۱۲"] },
    { day: "جمعه", rest: true, description: "استراحت کامل" }
  ],
  home: [
    { day: "شنبه", type: "قدرتی", exercises: ["اسکوات · ۳×۱۲", "شنا شیب‌دار · ۳×۸", "پل باسن · ۳×۱۵"] },
    { day: "یکشنبه", type: "هوازی", exercises: ["راه‌رفتن درجا · ۳×۱ دقیقه", "استپ جک · ۳×۳۰ ثانیه", "کشش ملایم"] },
    { day: "دوشنبه", rest: true, description: "استراحت و ریکاوری" },
    { day: "سه‌شنبه", type: "قدرتی", exercises: ["لانج ثابت · ۳×۸ هر پا", "سوپرمن · ۳×۱۰", "پلانک · ۳×۲۰ ثانیه"] },
    { day: "چهارشنبه", type: "هوازی", exercises: ["پیاده‌روی تند · ۲۰ دقیقه", "بالا آوردن زانو · ۳×۳۰ ثانیه"] },
    { day: "پنجشنبه", rest: true, description: "حرکات کششی یا استراحت" },
    { day: "جمعه", rest: true, description: "استراحت کامل" }
  ]
};

function renderWorkout(planName) {
  const plan = workoutPlans[planName];
  workoutGrid.replaceChildren(...plan.map((item, index) => {
    const card = document.createElement("article");
    card.className = `day-card${item.rest ? " is-rest" : ""}`;
    const head = document.createElement("div");
    head.className = "day-head";
    const day = document.createElement("span");
    day.className = "day-name";
    day.textContent = item.day;
    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = String(index + 1).padStart(2, "0");
    head.append(day, number);
    const type = document.createElement("span");
    type.className = "day-type";
    type.textContent = item.rest ? "ریکاوری" : item.type;
    card.append(head, type);

    if (item.rest) {
      const description = document.createElement("p");
      description.textContent = item.description;
      card.append(description);
    } else {
      const list = document.createElement("ul");
      item.exercises.forEach((exercise) => {
        const exerciseItem = document.createElement("li");
        exerciseItem.textContent = exercise;
        list.append(exerciseItem);
      });
      card.append(list);
    }
    return card;
  }));
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return { text: "کمتر از محدوده معمول", marker: 8 };
  if (bmi < 25) return { text: "در محدوده معمول", marker: 42 };
  if (bmi < 30) return { text: "بالاتر از محدوده معمول", marker: 68 };
  return { text: "در محدوده چاقی", marker: 91 };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const age = Number(form.elements.age.value);
  const weight = Number(form.elements.weight.value);
  const heightCm = Number(form.elements.height.value);
  const heightM = heightCm / 100;
  const sex = form.elements.sex.value;
  const activity = Number(form.elements.activity.value);
  const goal = form.elements.goal.value;
  const bmi = weight / (heightM * heightM);
  const bmr = (10 * weight) + (6.25 * heightCm) - (5 * age) + (sex === "male" ? 5 : -161);
  const maintenance = Math.round(bmr * activity);
  const adjustment = goal === "lose" ? -300 : goal === "gain" ? 300 : 0;
  const category = bmiCategory(bmi);
  const goalText = goal === "lose" ? "برای کاهش تدریجی" : goal === "gain" ? "برای افزایش تدریجی" : "برای حفظ وزن";

  document.querySelector("#bmi-value").innerHTML = `${bmi.toFixed(1)}<small> BMI</small>`;
  document.querySelector("#bmi-caption").textContent = category.text;
  document.querySelector("#bmi-marker").style.right = `${category.marker}%`;
  document.querySelector("#calorie-value").innerHTML = `${(maintenance + adjustment).toLocaleString("fa-IR")}<small> کیلوکالری</small>`;
  document.querySelector("#calorie-caption").textContent = `${goalText}؛ یک تخمین روزانه`;
  document.querySelector("#maintenance-value").textContent = maintenance.toLocaleString("fa-IR");
});

document.querySelectorAll(".workout-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".workout-tab").forEach((button) => {
      const isActive = button === tab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    renderWorkout(tab.dataset.plan);
  });
});

renderWorkout("beginner");
