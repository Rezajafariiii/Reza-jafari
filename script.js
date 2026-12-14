const form = document.querySelector("#fitness-form");
const workoutGrid = document.querySelector("#workout-grid");
const exerciseDialog = document.querySelector("#exercise-dialog");
const storageKey = "fityar-progress-v1";
const weekdays = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
const guideData = {
  squat: {
    title: "اسکوات",
    steps: ["پاها را تقریباً به عرض شانه باز کن و پنجه‌ها را کمی بیرون بده.", "لگن را به عقب و پایین ببر؛ زانوها در امتداد پنجه‌ها بمانند.", "با فشار کف پا آرام به حالت ایستاده برگرد."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت اسکوات"><path class="guide-floor" d="M25 151H335"/><circle class="guide-head" cx="105" cy="44" r="13"/><path class="guide-body" d="M105 58v39m0-23-23 23m23-23 20 18m-20 24-19 35m19-35 22 35"/><circle class="guide-head" cx="258" cy="61" r="13"/><path class="guide-body" d="m258 75-8 35m4-22-24 8m24-8 23 7m-27 15-24 14 23 20m9-34 25 14-22 20"/><path class="guide-arrow" d="M157 85h38m-10-10 10 10-10 10"/></svg>`
  },
  push: {
    title: "شنا یا پرس سینه",
    steps: ["دست‌ها را کمی بازتر از عرض شانه قرار بده و بدن را یک‌خط نگه دار.", "آرنج‌ها را کنترل‌شده خم کن و سینه را به سمت سطح یا زمین پایین ببر.", "بدون قفل‌کردن آرنج‌ها به نقطهٔ شروع برگرد؛ در خانه می‌توانی از دیوار شروع کنی."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت شنا"><path class="guide-floor" d="M25 145H335"/><circle class="guide-head" cx="75" cy="78" r="12"/><path class="guide-body" d="m87 84 62 16 31 30m-83-33-28 37m78-34-4 36m-65-5 24 0"/><circle class="guide-head" cx="246" cy="97" r="12"/><path class="guide-body" d="m258 100 52 5 18 23m-72-23-26 24m80-24-3 24m-66 0 23 0"/><path class="guide-arrow" d="M171 50v29m-9-10 9 10 9-10"/></svg>`
  },
  row: {
    title: "پارویی",
    steps: ["ستون فقرات را خنثی و شکم را منقبض نگه دار؛ از کمر قوز نکن.", "کش یا دسته را به سمت پایین دنده‌ها بکش و آرنج را نزدیک بدن نگه دار.", "آرام دست‌ها را جلو ببر تا حرکت را کامل کنی؛ شانه‌ها را بالا نینداز."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت پارویی"><path class="guide-floor" d="M25 151H335"/><circle class="guide-head" cx="105" cy="45" r="13"/><path class="guide-body" d="m105 59 12 42m-8-28-28 28m28-28 34 8m-14 3 35 6m-47-1-18 37m18-37 25 37"/><circle class="guide-head" cx="250" cy="45" r="13"/><path class="guide-body" d="m250 59 12 42m-8-28-28 28m28-28 18 0m-4 0 22 0m-34 0-18 37m18-37 25 37"/><path class="guide-arrow" d="M165 72h33m-10-9 10 9-10 9"/></svg>`
  },
  hinge: {
    title: "خم‌شدن از مفصل لگن",
    steps: ["زانوها را کمی نرم کن و وزنهٔ سبک را نزدیک پاها نگه دار.", "لگن را عقب ببر و تنه را با پشت صاف به جلو متمایل کن.", "با فشار پاها و حرکت لگن به جلو، آرام صاف بایست."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت خم‌شدن از لگن"><path class="guide-floor" d="M25 151H335"/><circle class="guide-head" cx="105" cy="40" r="13"/><path class="guide-body" d="M105 54v47m0-29-24 29m24-29 24 29m-24 0-18 50m18-50 20 50"/><circle class="guide-head" cx="258" cy="65" r="13"/><path class="guide-body" d="m250 78-29 32m17-19-24 8m24-8 21 14m-38-4-1 48m1-48 21 48"/><path class="guide-arrow" d="M158 83h38m-10-10 10 10-10 10"/></svg>`
  },
  bridge: {
    title: "پل باسن",
    steps: ["به پشت دراز بکش، زانوها را خم کن و کف پاها را روی زمین بگذار.", "شکم را کمی منقبض کن و لگن را تا هم‌راستاشدن تنه با ران‌ها بالا بیاور.", "یک لحظه مکث کن و لگن را آرام پایین ببر؛ کمر را بیش از حد گود نکن."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت پل باسن"><path class="guide-floor" d="M25 145H335"/><circle class="guide-head" cx="76" cy="119" r="12"/><path class="guide-body" d="m89 120 45 4 25 21m-25-21 18 20m12 1 32 0"/><circle class="guide-head" cx="244" cy="117" r="12"/><path class="guide-body" d="m257 117 35-30 30 55m-30-55-20 55m20-55 22 0"/><path class="guide-arrow" d="M164 121v-29m-9 10 9-10 9 10"/></svg>`
  },
  lunge: {
    title: "لانج ثابت",
    steps: ["برای تعادل، پاها را به اندازهٔ عرض لگن باز کن و در صورت نیاز کنار تکیه‌گاه بایست.", "یک پا را عقب ببر و هر دو زانو را آرام خم کن؛ زانوی جلو در امتداد پنجه بماند.", "با فشار پای جلو به حالت شروع برگرد و سپس سمت دیگر را انجام بده."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="دو مرحله حرکت لانج"><path class="guide-floor" d="M25 151H335"/><circle class="guide-head" cx="105" cy="42" r="13"/><path class="guide-body" d="M105 56v47m0-28-22 28m22-28 22 28m-22 0-17 48m17-48 18 48"/><circle class="guide-head" cx="257" cy="47" r="13"/><path class="guide-body" d="m257 61 0 45m0-25-22 25m22-25 22 25m-22 0-33 20 7 25m26-45 30 20-9 25"/><path class="guide-arrow" d="M158 84h38m-10-10 10 10-10 10"/></svg>`
  },
  core: {
    title: "ددباگ و تمرین میان‌تنه",
    steps: ["به پشت دراز بکش و شکم را آرام منقبض کن؛ کمر را در وضعیت راحت نگه دار.", "یک دست و پای مخالف را کنترل‌شده دور کن، بدون اینکه کمر از زمین جدا شود.", "به شروع برگرد و طرف دیگر را انجام بده؛ اگر کمر درد گرفت، دامنه را کم کن."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="تمرین کنترل میان‌تنه"><path class="guide-floor" d="M25 145H335"/><circle class="guide-head" cx="75" cy="119" r="12"/><path class="guide-body" d="m89 120 60 0m-35 0-24 25m60-25 23 25m-23-25 2-38m-3 38 38 0"/><circle class="guide-head" cx="247" cy="119" r="12"/><path class="guide-body" d="m261 120 48 0m-24 0-21 25m45-25 15 25m-63-25-4-38m4 38 33 0"/><path class="guide-arrow" d="M165 68h34m-10-9 10 9-10 9"/></svg>`
  },
  plank: {
    title: "پلانک",
    steps: ["ساعدها را زیر شانه بگذار و پاها را عقب ببر.", "سر، تنه و لگن را در یک خط نگه دار و به زمین نگاه کن.", "با حفظ تنفس تا زمانی نگه دار که فرم درست می‌ماند؛ برای شروع کوتاه انجام بده."],
    image: `<svg viewBox="0 0 360 180" role="img" aria-label="حالت پلانک"><path class="guide-floor" d="M25 145H335"/><circle class="guide-head" cx="90" cy="76" r="12"/><path class="guide-body" d="m102 81 72 22 78 13m-89-17-20 44m20-44-35 39m104-22 30 29m-30-29 28-21"/><path class="guide-arrow" d="M154 53h55m-10-9 10 9-10 9"/></svg>`
  }
};

const movementNames = {
  squat: { gym: "اسکوات دستگاه یا جام", home: "اسکوات وزن بدن", older: "نشستن و برخاستن از صندلی" },
  push: { gym: "پرس سینه یا شنا مایل", home: "شنا روی دیوار یا مایل", older: "شنا روی دیوار" },
  row: { gym: "پارویی دستگاه یا دمبل", home: "پارویی با کش", older: "پارویی با کش سبک" },
  hinge: { gym: "هیپ‌هینج یا ددلیفت رومانیایی سبک", home: "خم‌شدن کنترل‌شده از لگن", older: "خم‌شدن کم‌دامنه از لگن" },
  bridge: { gym: "پل باسن", home: "پل باسن", older: "پل باسن با دامنه راحت" },
  lunge: { gym: "لانج ثابت با تکیه‌گاه", home: "لانج ثابت با وزن بدن", older: "استپ کوتاه با تکیه‌گاه" },
  core: { gym: "ددباگ کنترل‌شده", home: "ددباگ کنترل‌شده", older: "ددباگ با دامنه کوتاه" },
  plank: { gym: "پلانک", home: "پلانک روی زانو یا دیوار", older: "پلانک دیواری" }
};

let progress = { weights: [], workouts: [], records: [] };

function bmiCategory(bmi) {
  if (bmi < 18.5) return { text: "کمتر از محدوده معمول", marker: 8 };
  if (bmi < 25) return { text: "در محدوده معمول", marker: 42 };
  if (bmi < 30) return { text: "بالاتر از محدوده معمول", marker: 68 };
  return { text: "در محدوده چاقی", marker: 91 };
}

function setResultValue(element, value, unit) {
  const small = document.createElement("small");
  small.textContent = ` ${unit}`;
  element.replaceChildren(document.createTextNode(value), small);
}

function getProfile() {
  return {
    age: Number(form.elements.age.value),
    weight: Number(form.elements.weight.value),
    height: Number(form.elements.height.value),
    sex: form.elements.sex.value,
    activity: Number(form.elements.activity.value),
    goal: form.elements.goal.value,
    experience: form.elements.experience.value,
    days: Number(form.elements.trainingDays.value),
    place: form.elements.trainingPlace.value
  };
}

function movementSet(profile) {
  const older = profile.age >= 65;
  const beginner = profile.experience === "beginner";
  const sets = older ? 2 : beginner ? 2 : profile.experience === "intermediate" ? 3 : 4;
  const reps = older ? "۸–۱۰" : profile.goal === "gain" ? "۸–۱۲" : profile.goal === "lose" ? "۱۰–۱۵" : "۸–۱۲";
  const selection = older ? "older" : profile.place;
  return {
    sets,
    reps,
    names: Object.fromEntries(Object.entries(movementNames).map(([key, choices]) => [key, choices[selection]]))
  };
}

function renderWorkout(profile) {
  const isPreview = !profile;
  if (!profile) {
    profile = { age: 25, goal: "maintain", experience: "beginner", days: 3, place: "home" };
    document.querySelector("#workout-summary").textContent =
      "نمونهٔ شروع برای تازه‌کارها · ۳ روز در هفته · تمرین در خانه. برای ساخت برنامهٔ شخصی‌تر، مشخصاتت را در فرم بالا وارد کن.";
  }

  const requestedDays = profile.days;
  const days = profile.experience === "beginner" ? Math.min(requestedDays, 3) : requestedDays;
  const trainingDays = days === 2 ? [0, 3] : days === 3 ? [0, 2, 4] : [0, 2, 4, 6];
  const volume = movementSet(profile);
  const ageNote = profile.age >= 65 ? " برای ۶۵ سال به بالا، نسخه‌های کم‌فشارتر و دامنهٔ راحت‌تر انتخاب شده‌اند." : "";
  const daysNote = days < requestedDays ? ` برای شروع، تعداد جلسات از ${requestedDays} به ${days} روز تعدیل شد.` : "";
  const goalLabel = { lose: "کاهش وزن تدریجی", gain: "افزایش عضله و وزن تدریجی", maintain: "حفظ وزن و آمادگی" }[profile.goal];
  const experienceLabel = { beginner: "تازه‌کار", intermediate: "متوسط", advanced: "باتجربه" }[profile.experience];
  if (!isPreview) {
    document.querySelector("#workout-summary").textContent =
      `${goalLabel} · سن ${profile.age.toLocaleString("fa-IR")} · سطح ${experienceLabel} · ${days.toLocaleString("fa-IR")} روز در هفته · ${profile.place === "home" ? "خانه" : "باشگاه"}.${ageNote}${daysNote} وزن برای تخمین‌های بدنی استفاده می‌شود، نه تعیین وزنهٔ تمرین.`;
  }

  const plan = weekdays.map((day, index) => {
    const sessionIndex = trainingDays.indexOf(index);
    if (sessionIndex < 0) {
      return {
        day,
        rest: true,
        description: profile.goal === "lose" ? "استراحت یا پیاده‌روی آرام، اگر برایت مناسب است." : "ریکاوری، خواب کافی و حرکت سبک."
      };
    }

    const split = days === 4 && profile.experience !== "beginner";
    const splitType = split ? ["بالاتنه A", "پایین‌تنه A", "بالاتنه B", "پایین‌تنه B"][sessionIndex] : "تمام بدن";
    const upper = sessionIndex % 2 === 0;
    const keys = split
      ? upper ? ["push", "row", "core"] : ["squat", "hinge", "bridge", "lunge"]
      : sessionIndex % 2 === 0 ? ["squat", "push", "row", "bridge", "core"] : ["hinge", "lunge", "push", "row", "plank"];
    return {
      day,
      type: splitType,
      exercises: keys.map((key) => ({ key, name: volume.names[key], sets: volume.sets, reps: key === "plank" ? "۲۰–۳۰ ثانیه" : volume.reps }))
    };
  });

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
        const row = document.createElement("li");
        row.className = "exercise-row";
        const label = document.createElement("span");
        label.textContent = `${exercise.name} · ${exercise.sets.toLocaleString("fa-IR")}×${exercise.reps}`;
        const guideButton = document.createElement("button");
        guideButton.type = "button";
        guideButton.className = "exercise-help";
        guideButton.dataset.exercise = exercise.key;
        guideButton.setAttribute("aria-label", `راهنمای ${guideData[exercise.key].title}`);
        guideButton.textContent = "آموزش";
        row.append(label, guideButton);
        list.append(row);
      });
      card.append(list);
    }
    return card;
  }));
}

function dateToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric" })
    .format(new Date(`${value}T12:00:00`));
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return;
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.weights) || !Array.isArray(parsed.workouts) || !Array.isArray(parsed.records)) {
      throw new Error("ساختار سوابق ذخیره‌شده معتبر نیست.");
    }
    progress = parsed;
  } catch (error) {
    document.querySelector("#progress-message").textContent =
      `خواندن سوابق از حافظهٔ مرورگر ممکن نشد: ${error.message}`;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    document.querySelector("#progress-message").textContent = "سوابق روی همین مرورگر ذخیره شد؛ با دستگاه دیگر همگام نمی‌شود.";
    return true;
  } catch (error) {
    document.querySelector("#progress-message").textContent = `ذخیرهٔ سوابق ممکن نشد: ${error.message}`;
    return false;
  }
}

function renderHistory(selector, items, formatter, emptyText) {
  const list = document.querySelector(selector);
  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "history-empty";
    empty.textContent = emptyText;
    list.replaceChildren(empty);
    return;
  }
  list.replaceChildren(...items.slice().reverse().slice(0, 5).map((item) => {
    const entry = document.createElement("li");
    entry.textContent = formatter(item);
    return entry;
  }));
}

function renderProgress() {
  const latestWeight = progress.weights[progress.weights.length - 1];
  document.querySelector("#latest-weight").textContent =
    latestWeight ? Number(latestWeight.value).toLocaleString("fa-IR") : "—";
  document.querySelector("#workout-count").textContent = progress.workouts.length.toLocaleString("fa-IR");
  const best = progress.records.slice().sort((a, b) => b.load - a.load || b.reps - a.reps)[0];
  document.querySelector("#best-record").textContent = best
    ? best.exercise === "plank"
      ? `${Number(best.reps).toLocaleString("fa-IR")} ثانیه`
      : `${Number(best.load).toLocaleString("fa-IR")} × ${Number(best.reps).toLocaleString("fa-IR")}`
    : "—";
  document.querySelector("#best-record-unit").textContent = best
    ? `${guideData[best.exercise]?.title || best.exercise} · ${best.exercise === "plank" ? "بهترین زمان" : "کیلوگرم × تکرار"}`
    : "هنوز رکوردی ثبت نشده";
  renderHistory("#weight-history", progress.weights, (item) => `${formatDate(item.date)} · ${Number(item.value).toLocaleString("fa-IR")} کیلوگرم`, "هنوز وزنی ثبت نکرده‌ای.");
  renderHistory("#workout-history", progress.workouts, (item) => `${formatDate(item.date)} · جلسهٔ تمرین`, "هنوز جلسه‌ای ثبت نکرده‌ای.");
  renderHistory("#record-history", progress.records, (item) =>
    item.exercise === "plank"
      ? `${formatDate(item.date)} · پلانک: ${Number(item.reps).toLocaleString("fa-IR")} ثانیه`
      : `${formatDate(item.date)} · ${guideData[item.exercise]?.title || item.exercise}: ${Number(item.load).toLocaleString("fa-IR")} کیلو × ${Number(item.reps).toLocaleString("fa-IR")} تکرار`,
  "هنوز رکوردی ثبت نکرده‌ای.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const profile = getProfile();
  const heightM = profile.height / 100;
  const bmi = profile.weight / (heightM * heightM);
  const displayedBmi = Number(bmi.toFixed(1));
  const bmr = (10 * profile.weight) + (6.25 * profile.height) - (5 * profile.age) + (profile.sex === "male" ? 5 : -161);
  const maintenance = Math.round(bmr * profile.activity);
  const adjustment = profile.goal === "lose" ? -300 : profile.goal === "gain" ? 300 : 0;
  const category = bmiCategory(displayedBmi);
  const goalText = profile.goal === "lose" ? "برای کاهش تدریجی" : profile.goal === "gain" ? "برای افزایش تدریجی" : "برای حفظ وزن";

  setResultValue(document.querySelector("#bmi-value"), bmi.toFixed(1), "BMI");
  document.querySelector("#bmi-caption").textContent = category.text;
  document.querySelector("#bmi-marker").style.right = `${category.marker}%`;
  setResultValue(document.querySelector("#calorie-value"), (maintenance + adjustment).toLocaleString("fa-IR"), "کیلوکالری");
  document.querySelector("#calorie-caption").textContent = `${goalText}؛ تخمین روزانه بر پایهٔ فعالیت انتخاب‌شده`;
  document.querySelector("#maintenance-value").textContent = maintenance.toLocaleString("fa-IR");
  renderWorkout(profile);
});

function openExerciseGuide(exerciseKey) {
  const guide = guideData[exerciseKey];
  if (!guide) return;
  document.querySelector("#exercise-title").textContent = guide.title;
  document.querySelector("#exercise-illustration").innerHTML = guide.image;
  const steps = document.querySelector("#exercise-steps");
  steps.replaceChildren(...guide.steps.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));
  exerciseDialog.showModal();
}

workoutGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-exercise]");
  if (button) openExerciseGuide(button.dataset.exercise);
});

document.querySelector("#close-exercise").addEventListener("click", () => exerciseDialog.close());
exerciseDialog.addEventListener("click", (event) => {
  if (event.target === exerciseDialog) exerciseDialog.close();
});

document.querySelector("#record-exercise").addEventListener("change", (event) => {
  const isPlank = event.target.value === "plank";
  document.querySelector("#record-load-field").hidden = isPlank;
  document.querySelector("#record-load").disabled = isPlank;
  document.querySelector("#record-reps-label").textContent = isPlank ? "مدت (ثانیه)" : "تکرار";
});

document.querySelector("#weight-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const weightForm = event.currentTarget;
  if (!weightForm.reportValidity()) return;
  progress.weights.push({
    value: Number(weightForm.elements["progress-weight"].value),
    date: weightForm.elements["weight-date"].value
  });
  progress.weights.sort((a, b) => a.date.localeCompare(b.date));
  if (saveProgress()) {
    renderProgress();
    weightForm.reset();
    document.querySelector("#weight-date").value = dateToday();
  }
});

document.querySelector("#log-workout").addEventListener("click", () => {
  progress.workouts.push({ date: dateToday() });
  if (saveProgress()) renderProgress();
});

document.querySelector("#record-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const recordForm = event.currentTarget;
  if (!recordForm.reportValidity()) return;
  progress.records.push({
    exercise: recordForm.elements["record-exercise"].value,
    load: Number(recordForm.elements["record-load"].value),
    reps: Number(recordForm.elements["record-reps"].value),
    date: dateToday()
  });
  if (saveProgress()) {
    renderProgress();
    recordForm.reset();
    document.querySelector("#record-load").disabled = false;
    document.querySelector("#record-load-field").hidden = false;
    document.querySelector("#record-reps-label").textContent = "تکرار";
  }
});

document.querySelector("#clear-progress").addEventListener("click", () => {
  if (!window.confirm("همهٔ وزن‌ها، جلسه‌ها و رکوردهای ذخیره‌شده پاک شوند؟ این کار برگشت‌پذیر نیست.")) return;
  progress = { weights: [], workouts: [], records: [] };
  try {
    localStorage.removeItem(storageKey);
    storageReady = true;
    document.querySelector("#progress-message").textContent = "همهٔ سوابق از این مرورگر پاک شد.";
  } catch (error) {
    document.querySelector("#progress-message").textContent = `پاک‌کردن سوابق ممکن نشد: ${error.message}`;
  }
  renderProgress();
});

document.querySelector("#age").addEventListener("input", (event) => {
  event.currentTarget.setCustomValidity(Number(event.currentTarget.value) < 18 ? "این محاسبه‌گر برای بزرگسالان ۱۸ سال به بالا طراحی شده است." : "");
});

document.querySelector("#weight-date").value = dateToday();
document.querySelector("#record-form").elements["record-exercise"].dispatchEvent(new Event("change"));
loadProgress();
renderProgress();
renderWorkout(null);
