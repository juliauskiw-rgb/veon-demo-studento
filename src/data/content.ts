// All facts come from veon/client.json and the client's own site texts (audit). Nothing invented.
export const FUTURE = "Розділ у розробці";
export const FORM_NOTE = "Онлайн-заявка з'явиться в повній версії сайту";

export const contacts = {
  telegram: "https://t.me/+380938329600",
  phones: [
    { label: "+380 93 832 96 00", href: "tel:+380938329600" },
    { label: "+380 96 497 47 77", href: "tel:+380964974777" },
  ],
  email: "studento.it.academy@gmail.com",
  address: "м. Львів, вул. Антоновича, 31",
  instagram: "https://www.instagram.com/studento.it.academy/",
  facebook: "https://www.facebook.com/studento.it.academy",
};

export const nav = [
  { href: "#catalog", label: "Курси" },
  { href: "#trial", label: "Пробне заняття" },
  { href: "#format", label: "Формат і вартість" },
  { href: "#team", label: "Викладачі" },
  { href: "#faq", label: "Питання" },
  { href: "#contacts", label: "Контакти" },
];

export type Group = "kids" | "teens" | "adults";
export const groups: { id: Group; age: string; label: string; courses: string }[] = [
  { id: "kids", age: "7–12", label: "Діти", courses: "Scratch, Minecraft, Roblox Studio" },
  { id: "teens", age: "13+", label: "Підлітки", courses: "Python, Java, JavaScript та ще 7 курсів" },
  { id: "adults", age: "Дорослі", label: "Навчання з нуля", courses: "Frontend, Backend, UI/UX-дизайн" },
];

// Kids: bars on the age axis 7..14
export const kidsCourses = [
  { name: "Scratch", from: 7, to: 12, text: "Програмування блоками: від першої анімації до власної гри з презентацією." },
  { name: "Minecraft", from: 8, to: 12, text: "Minecraft Education і блоки MakeCode: фінальний проєкт — власний світ «Парк пригод»." },
  { name: "Roblox Studio", from: 10, to: 14, text: "Скрипти Luau, NPC і інтерфейс гри: фінальний результат — власна 3D-гра." },
];

export const teensCourses = [
  { name: "Python", age: "з 13 років", text: "Від основ мови до роботи з даними і власного фінального проєкту." },
  { name: "Java", age: "з 13 років", text: "Об'єктно-орієнтоване програмування і власні проєкти для портфоліо." },
  { name: "JavaScript", age: "з 13 років", text: "Мова, яка оживляє вебсторінки: інтерактивні вебзастосунки." },
  { name: "TypeScript", age: "з 13 років", text: "Типізація для JavaScript і надійні, масштабовані застосунки." },
  { name: "C#", age: "з 13 років", text: "Десктопні, веб- та ігрові застосунки: .NET і Unity." },
  { name: "C++", age: "з 13 років", text: "Фундамент професійного програмування: алгоритми і робота з пам'яттю." },
  { name: "UI/UX-дизайн", age: "з 13 років", text: "Від дослідження аудиторії до інтерактивного прототипу і портфоліо." },
  { name: "Frontend", age: "з 14 років", text: "HTML, CSS, JavaScript і React: перше портфоліо вебінтерфейсів." },
  { name: "Базова англійська", age: "з 13 років", text: "" },
  { name: "Soft Skills", age: "з 13 років", text: "" },
];

export const adultTracks = [
  {
    name: "Frontend-розробка",
    text: "Створення інтерактивних, швидких вебсайтів і застосунків.",
    courses: [
      { name: "Frontend", age: "з 14 років" },
      { name: "JavaScript", age: "з 13 років" },
      { name: "TypeScript", age: "з 13 років" },
      { name: "React", age: "з 15 років" },
      { name: "Angular", age: "з 15 років" },
    ],
  },
  {
    name: "Backend-розробка",
    text: "Серверна частина застосунків, API і бази даних.",
    courses: [
      { name: "Backend", age: "з 15 років" },
      { name: "Python", age: "з 13 років" },
      { name: "Django", age: "з 15 років" },
      { name: "Java", age: "з 13 років" },
      { name: "Spring", age: "з 15 років" },
      { name: "C#", age: "з 13 років" },
      { name: "C++", age: "з 13 років" },
    ],
  },
  {
    name: "Дизайн",
    text: "Проєктування цифрових продуктів: дослідження, прототипи, тестування.",
    courses: [{ name: "UI/UX-дизайн", age: "з 13 років" }],
  },
];

export const founder = {
  name: "Олександр Николяк",
  role: "Засновник академії, інженер",
  courses: "Backend-розробка, Python, Django, SQL",
  quote: "Ми створили Studento Academy, щоб дати людям шанс навчатися, розвиватися й створювати.",
  img: "nykolyak",
};

export const team = [
  { name: "Галина Рибак", img: "rybak", courses: "Комп'ютерна грамотність, Scratch, основи веброзробки", exp: "" },
  { name: "Людмила Ухань", img: "ukhan", courses: "Веброзробка, JavaScript, React, верстка", exp: "понад 8 років викладання" },
  { name: "Вікторія Бойчук", img: "boichuk", courses: "Python, Roblox Studio, Tinkercad, Canva, Photoshop, Arduino", exp: "понад 17 років викладання" },
  { name: "Любомир Іздепський", img: "izdepskyi", courses: "Java, Spring, англійська (просунутий рівень)", exp: "" },
  { name: "Олександра Дубрівна", img: "dubrivna", courses: "HTML, CSS, JavaScript, React", exp: "" },
  { name: "Михайло Жук", img: "zhuk", courses: "Frontend, JavaScript, React, майстерня веброзробки", exp: "" },
  { name: "Тарас Обервенець", img: "obervenets", courses: "C++", exp: "" },
  { name: "Олексій Ковальов", img: "", initials: "О. К.", courses: "Python, Django, SQL", exp: "" },
  { name: "Юліана Саган", img: "sahan", courses: "Менеджерка освітніх проєктів", exp: "" },
];

export const timeline = [
  { year: "2022", text: "Старт академії" },
  { year: "2023", text: "Соціальна програма для ветеранів" },
  { year: "2024", text: "Фокус на проєктах учнів" },
  { year: "2025", text: "Розширення програм для дітей-сиріт" },
  { year: "2026", text: "400+ студентів на місяць онлайн і офлайн-програми у Львові" },
];

export const faq = [
  { q: "Скільки триває навчання?", a: "Тривалість залежить від обраного формату. У середньому курси тривають від 4 до 7 місяців і складаються з модулів. Кожен модуль містить 5 занять, після яких ви поступово переходите до наступного рівня складності." },
  { q: "Хто може навчатися в STUDENTO Academy?", a: "Ми навчаємо дітей, підлітків і дорослих. Жодних обмежень — усе починається з вашого бажання, а знання ми даємо з нуля." },
  { q: "Як дізнатися, чи підходить мені напрям програмування?", a: "Запишіться на безоплатне пробне заняття — ми оцінимо ваші здібності, покажемо формат навчання та допоможемо вибрати правильний напрям." },
  { q: "Чи можу я оплатити курс зараз, а почати навчання пізніше?", a: "Так. Ви можете забронювати місце й оплатити навчання заздалегідь за умови, що впродовж місяця студент приступить до навчання в академії." },
  { q: "Як оплатити курс?", a: "Оплату можна здійснити онлайн. Також доступна розстрочка без переплат." },
  { q: "Чи буде у мене підтримка під час навчання?", a: "Так. Ви отримаєте доступ до спільноти студентів і менторів академії, де можна ставити питання й отримувати поради." },
  { q: "Чи перевіряються домашні завдання?", a: "Домашні завдання виконуються за принципом «Якщо код працює — усе зроблено правильно». Ментор курсу також показує правильні рішення під час заняття." },
  { q: "Чи можна повернути кошти, якщо курс не сподобається?", a: "Повернення коштів ми не здійснюємо, адже перед стартом навчання ви можете пройти безоплатне пробне заняття. Воно допоможе зрозуміти, чи підходить вам формат і напрям курсу." },
];
