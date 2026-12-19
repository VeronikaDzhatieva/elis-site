
/* Настройки лампочек:
   x — положение по горизонтали
   len — длина провода
   s — размер лампочки
   a — угол качания
   t — скорость качания
   d — задержка анимации
   hm — скрыть на небольших экранах
*/

const lampsData = [
  { x: 6,  len: "12vh", s: .9,  a: 2.2, t: 5.2, d: -1,   hm: true },
  { x: 19, len: "30vh", s: 1,   a: 1.8, t: 6.1, d: -3 },
  { x: 32, len: "18vh", s: .85, a: 2.6, t: 4.8, d: -2,   hm: true },
  { x: 46, len: "34vh", s: 1.2, a: 1.4, t: 7.2, d: -1.5, first: true },
  { x: 60, len: "14vh", s: .8,  a: 2.8, t: 4.6, d: -3.5, hm: true },
  { x: 74, len: "28vh", s: 1,   a: 1.9, t: 5.7, d: -2.5 },
  { x: 88, len: "20vh", s: 1.05,a: 1.7, t: 6.4, d: -5 }
];

const bulbSVG = `
  <svg viewBox="0 0 60 90" aria-hidden="true">
    <rect class="metal" x="22" y="0" width="16" height="20" rx="2"/>
    <rect class="metal" x="17" y="17" width="26" height="7" rx="2"/>
    <path class="glass" d="M30 24C14 24 8 40 8 52c0 14 12 20 14 30h16c2-10 14-16 14-30 0-12-6-28-22-28z"/>
    <path class="fil" d="M25 80V54l3-7 4 9 3-9v33"/>
  </svg>
`;

const lampsContainer = document.getElementById("lamps");

if (lampsContainer) {
  lampsData.forEach((lampData) => {
    const lamp = document.createElement("button");

    lamp.type = "button";
    lamp.className = "lamp on";

    if (lampData.hm) {
      lamp.classList.add("hm");
    }

    if (lampData.first) {
      lamp.classList.add("first");
    }

    lamp.setAttribute(
      "aria-label",
      "Включить или выключить лампочку"
    );

    lamp.style.cssText = `
      --x: ${lampData.x}%;
      --len: ${lampData.len};
      --s: ${lampData.s};
      --a: ${lampData.a}deg;
      --t: ${lampData.t}s;
      --d: ${lampData.d}s;
    `;

    lamp.innerHTML = `
      <span class="cord"></span>
      ${bulbSVG}
      <span class="halo"></span>
    `;

    lamp.addEventListener("click", () => {
      lamp.classList.toggle("on");
    });

    lampsContainer.appendChild(lamp);
  });
}

/* Форма заявки
   Пока открывает почтовое приложение.
   Замени адрес после согласования контактов с клиентом.
*/

const EMAIL = "info@example.ru";

const contactForm = document.getElementById("form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const message = formData.get("msg");

    const body =
      `Имя: ${name}\n` +
      `Телефон: ${phone}\n\n` +
      `${message}`;

    const mailto =
      `mailto:${EMAIL}` +
      `?subject=${encodeURIComponent("Заявка с сайта ЭЛИС")}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    const successMessage = document.getElementById("ok");

    if (successMessage) {
      successMessage.style.display = "block";
    }
  });
}
