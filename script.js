const format = document.querySelector("#format");
const lessons = document.querySelector("#lessons");
const lessonsValue = document.querySelector("#lessonsValue");
const extras = [...document.querySelectorAll("[data-extra]")];
const total = document.querySelector("#total");
const perLesson = document.querySelector("#perLesson");

const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

function updatePrice() {
  const lessonPrice = Number(format.value);
  const lessonCount = Number(lessons.value);
  const extraSum = extras
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + Number(item.value), 0);
  const monthly = lessonPrice * lessonCount + extraSum;

  lessonsValue.textContent = lessonCount;
  total.textContent = money.format(monthly);
  perLesson.textContent = `${money.format(lessonPrice)} за урок`;
}

[format, lessons, ...extras].forEach((control) => {
  control.addEventListener("input", updatePrice);
  control.addEventListener("change", updatePrice);
});

updatePrice();
