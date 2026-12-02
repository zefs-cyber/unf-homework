/*
  Список домашних заданий.
  Чтобы добавить новое ДЗ:
    1. Положите его страницу в папку hw/<дата>-<тема>/index.html
    2. Допишите объект (draft: true — пометка «Не готово» в меню) в HOMEWORKS ниже (самое новое можно ставить в конец — порядок по дате считается сам).
    3. Если начался новый модуль, добавьте его в MODULES.
*/
window.COURSE = {
  short: "УНФ",
  title: "Управленцы нового формата",
  student: "Машрабов Диловар"
};

window.MODULES = [
  { id: "m2", title: "Модуль 2 · Коммуникация" }
];

window.HOMEWORKS = [
  {
    id: "2026-09-23-argumentation",
    module: "m2",
    date: "2026-09-23",
    type: "ДЗ",
    title: "Риторика и аргументация",
    subtitle: "Разбор трёх выступлений: Кинг, «Отдел новостей», Али",
    path: "hw/2026-09-23-argumentation/index.html"
  },
  {
    id: "2026-10-07-reframing",
    module: "m2",
    date: "2026-10-07",
    type: "ДЗ",
    title: "Рефрейминг",
    subtitle: "30 фраз: смена рамки от оценки к решению",
    path: "hw/2026-10-07-reframing/index.html"
  },
  {
    id: "2026-11-25-seven-days",
    module: "m2",
    date: "2026-11-25",
    type: "ДЗ",
    draft: true,
    title: "Семь дней моего слова",
    subtitle: "3 обязательства, выбрано №3: есть 3 раза в день",
    path: "hw/2026-11-25-seven-days/index.html"
  }
];
