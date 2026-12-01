/* Допоміжні функції керування виводом для lab_5.html */
const consoleOutputEl = document.getElementById('console-output');
const activeTaskTitleEl = document.getElementById('active-task-title');
const lab5ClickAreaEl = document.getElementById('lab5-click-area');

let lab5IntervalId = null;
let lab5TimeoutId = null;

function formatArg(arg) {
  if (typeof arg === 'object' && arg !== null) {
    try {
      return JSON.stringify(arg, null, 2);
    } catch (e) {
      return String(arg);
    }
  }
  return String(arg);
}

function appLog(...args) {
  console.log(...args);
  if (consoleOutputEl) {
    const line = args.map(formatArg).join(' ');
    consoleOutputEl.textContent += (consoleOutputEl.textContent ? '\n' : '') + line;
  }
}

function clearConsoleScreen(title = 'Вивід очищено') {
  if (activeTaskTitleEl) activeTaskTitleEl.textContent = title;
  if (consoleOutputEl) consoleOutputEl.textContent = '';
}

function prepareTaskScreen(title, showClickBox = false) {
  if (lab5IntervalId !== null) {
    clearInterval(lab5IntervalId);
    lab5IntervalId = null;
  }
  if (lab5TimeoutId !== null) {
    clearTimeout(lab5TimeoutId);
    lab5TimeoutId = null;
  }
  if (lab5ClickAreaEl) {
    lab5ClickAreaEl.classList.toggle('hidden', !showClickBox);
  }
  clearConsoleScreen(title);
  console.clear();
}

function activateTask(btnEl, taskFn) {
  document.querySelectorAll('.task-btn').forEach((btn) => btn.classList.remove('active'));
  btnEl.classList.add('active');
  taskFn();
}

/* ============================================================================
   1.1. ПІДТЕМА «ОБ'ЄКТ» (Варіант 5: завдання 5, 9)
   ============================================================================ */
function runLab5Part1() {
  prepareTaskScreen("ЛР №5 — 1.1. Підтема «Об'єкт» (Варіант 5: завдання 5, 9)");

  /* Завдання 5. Зміна властивостей об'єкта */
  appLog("=== Завдання 5 (Зміна властивостей об'єкта) ===");
  const car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2020,
    color: 'Чорний',
  };
  appLog(`Початкові значення: рік — ${car.year}, колір — ${car.color}`);

  car.year = 2024;
  car.color = 'Білий перламутр';
  appLog(`Оновлені значення: рік — ${car.year}, колір — ${car.color}`);

  /* Завдання 9. Вкладені об'єкти */
  appLog("\n=== Завдання 9 (Вкладені об'єкти) ===");
  const user = {
    firstName: 'Назар',
    lastName: 'Дорошенко',
    age: 20,
    address: {
      city: 'Київ',
      street: 'Берестейський проспект',
      house: 37,
      zipCode: '03056',
    },
  };
  appLog(`Місто: ${user.address.city}, вулиця: ${user.address.street}`);
}

/* ============================================================================
   1.2. ПІДТЕМА «МЕТОДИ ОБ'ЄКТА» (Варіант 5: завдання 5, 8)
   ============================================================================ */
function runLab5Part2() {
  prepareTaskScreen("ЛР №5 — 1.2. Підтема «Методи об'єкта» (Варіант 5: завдання 5, 8)");

  /* Завдання 5. Обчислення суми числових значень через Object.values() */
  appLog('=== Завдання 5 (Object.values) ===');
  const order = {
    product1: 450,
    product2: 1200,
    product3: 320,
    product4: 830,
  };

  const prices = Object.values(order);
  let totalOrderSum = 0;
  for (const price of prices) {
    totalOrderSum += price;
  }
  appLog('Ціни товарів у замовленні:', prices);
  appLog(`Загальна сума замовлення: ${totalOrderSum} грн`);

  /* Завдання 8. Створення копії об'єкта через Object.assign() */
  appLog('\n=== Завдання 8 (Object.assign) ===');
  const product = {
    name: 'Навушники AirPods 4',
    price: 6500,
    category: 'Електроніка',
  };

  const productCopy = Object.assign({}, product);
  productCopy.price = 5900;

  appLog('Початковий об’єкт product:', product);
  appLog('Копія об’єкта productCopy:', productCopy);
  appLog(`Чи змінилася ціна в початковому об'єкті? ${product.price !== 6500}`);
}

/* ============================================================================
   1.3. ПІДТЕМА «МАСИВ ОБ'ЄКТІВ» (Варіант 5: завдання 5, 10)
   ============================================================================ */
function runLab5Part3() {
  prepareTaskScreen("ЛР №5 — 1.3. Підтема «Масив об'єктів» (Варіант 5: завдання 5, 10)");

  /* Завдання 5. Видалення об'єкта з масиву за допомогою pop() */
  appLog('=== Завдання 5 (Видалення методом pop) ===');
  const employees = [
    { id: 1, name: 'Олександр Коваль', position: 'Frontend Developer' },
    { id: 2, name: 'Аліна Савченко', position: 'UI/UX Designer' },
    { id: 3, name: 'Дмитро Мельник', position: 'Backend Developer' },
    { id: 4, name: 'Ірина Бондар', position: 'QA Engineer' },
  ];

  appLog('Масив до видалення:', [...employees]);
  const removedEmployee = employees.pop();
  appLog('Видалений працівник:', removedEmployee);
  appLog('Масив після видалення:', employees);

  /* Завдання 10. Створення нового масиву імен через for...of */
  appLog('\n=== Завдання 10 (Масив імен студентів) ===');
  const groupStudents = [
    { id: 1, name: 'Назар', age: 20, group: 'ІА-44' },
    { id: 2, name: 'Дмитро', age: 20, group: 'ІА-44' },
    { id: 3, name: 'Аліна', age: 19, group: 'ІА-44' },
    { id: 4, name: 'Максим', age: 21, group: 'ІА-44' },
  ];

  const studentNames = [];
  for (const student of groupStudents) {
    studentNames.push(student.name);
  }
  appLog('Початковий масив студентів:', groupStudents);
  appLog('Новий масив імен:', studentNames);
}

/* ============================================================================
   1.4. ПІДТЕМА «ДЕСТРУКТУРИЗАЦІЯ ОБ'ЄКТІВ» (Варіант 5: завдання 1, 5, 8)
   ============================================================================ */
function runLab5Part4() {
  prepareTaskScreen("ЛР №5 — 1.4. Підтема «Деструктуризація об'єктів» (Варіант 5: завдання 1, 5, 8)");

  /* Завдання 1. Базова деструктуризація об'єкта */
  appLog('=== Завдання 1 (Базова деструктуризація) ===');
  const studentObj = {
    name: 'Назар Дорошенко',
    age: 20,
    group: 'ІА-44',
    course: 3,
  };
  const { name, age, group, course } = studentObj;
  appLog(`Ім'я: ${name}, Вік: ${age}, Група: ${group}, Курс: ${course}`);

  /* Завдання 5. Отримання решти властивостей через rest (...) */
  appLog('\n=== Завдання 5 (Оператор rest ...) ===');
  const fullStudent = {
    name: 'Назар Дорошенко',
    age: 20,
    group: 'ІА-44',
    email: 'doroshenko@kpi.ua',
    phone: '+380991234567',
    course: 3,
  };
  const { name: stName, group: stGroup, ...otherStudentDetails } = fullStudent;
  appLog('Ім’я:', stName, '| Група:', stGroup);
  appLog('Решта властивостей (rest):', otherStudentDetails);

  /* Завдання 8. Деструктуризація зі значеннями за замовчуванням у функції */
  appLog('\n=== Завдання 8 (Значення за замовчуванням у параметрах) ===');
  function createUser({ name, email, role = 'user' }) {
    return { name, email, role };
  }
  appLog('Без role:', createUser({ name: 'Олена', email: 'olena@gmail.com' }));
  appLog('З role:', createUser({ name: 'Назар', email: 'nazar@kpi.ua', role: 'admin' }));
}

/* ============================================================================
   1.5. ПІДТЕМА «CALLBACK-ФУНКЦІЇ» (Варіант 5: завдання 5, 7)
   ============================================================================ */
function runLab5Part5() {
  prepareTaskScreen('ЛР №5 — 1.5. Підтема «Callback-функції» (Варіант 5: завдання 5, 7)');

  /* Завдання 5. Повторне виконання функції */
  appLog('=== Завдання 5 (repeatAction) ===');
  function repeatAction(count, callback) {
    for (let i = 1; i <= count; i += 1) {
      callback(i);
    }
  }
  function printInterestingMessage(step) {
    appLog(`[${step}] JavaScript - цікаво!`);
  }
  repeatAction(3, printInterestingMessage);

  /* Завдання 7. Відкладене виконання повідомлення (setTimeout 3 сек) */
  appLog('\n=== Завдання 7 (showMessage — очікуйте 3 секунди...) ===');
  function showMessage(text, callback) {
    lab5TimeoutId = setTimeout(() => {
      lab5TimeoutId = null;
      callback(text);
    }, 3000);
  }
  function logDelayedText(msg) {
    appLog(`[Через 3 сек] Повідомлення: ${msg}`);
  }
  showMessage('Відкладений callback успішно спрацював!', logDelayedText);
}

/* ============================================================================
   1.6. ПІДТЕМА «СТРІЛОЧНІ ФУНКЦІЇ» (Варіант 5: завдання 5, 8)
   ============================================================================ */
function runLab5Part6() {
  prepareTaskScreen('ЛР №5 — 1.6. Підтема «Стрілочні функції» (Варіант 5: завдання 5, 8)');

  /* Завдання 5. Обчислення вартості товару зі знижкою */
  appLog('=== Завдання 5 (calculateDiscount) ===');
  const calculateDiscount = (price, discountPercent) =>
    price - (price * discountPercent) / 100;

  appLog(`Ціна 2000 грн зі знижкою 15%: ${calculateDiscount(2000, 15)} грн`);
  appLog(`Ціна 500 грн зі знижкою 20%: ${calculateDiscount(500, 20)} грн`);

  /* Завдання 8. Стрілочна функція з кількома інструкціями */
  appLog('\n=== Завдання 8 (calculateArea) ===');
  const calculateArea = (length, width) => {
    const area = length * width;
    const perimeter = 2 * (length + width);
    return { area, perimeter };
  };
  appLog('Прямокутник 10x5:', calculateArea(10, 5));
}

/* ============================================================================
   1.7. ПІДТЕМА «СТРІЛОЧНІ ФУНКЦІЇ ЯК КОЛБЕКИ» (Варіант 5: завдання 2, 5, 8)
   ============================================================================ */
function runLab5Part7() {
  prepareTaskScreen(
    'ЛР №5 — 1.7. Підтема «Стрілочні функції як колбеки» (Варіант 5: завдання 2, 5, 8)',
    true
  );

  /* Завдання 2. Використання callback для математичних операцій */
  appLog('=== Завдання 2 (calculate зі стрілочними колбеками) ===');
  const calculate = (a, b, operation) => operation(a, b);
  appLog('Додавання (12 + 4):', calculate(12, 4, (x, y) => x + y));
  appLog('Віднімання (12 - 4):', calculate(12, 4, (x, y) => x - y));
  appLog('Множення (12 * 4):', calculate(12, 4, (x, y) => x * y));

  /* Завдання 5. Обробка натискання кнопки через addEventListener */
  appLog('\n=== Завдання 5 (Натисніть кнопку в блоці нижче) ===');

  /* Завдання 8. Повторне виконання стрілочної функції (setInterval) */
  appLog('\n=== Завдання 8 (Лічильник setInterval на 5 секунд) ===');
  let counter = 0;
  lab5IntervalId = setInterval(() => {
    counter += 1;
    appLog(`Лічильник (setInterval): ${counter}`);

    if (counter === 5) {
      clearInterval(lab5IntervalId);
      lab5IntervalId = null;
      appLog('Лічильник зупинено після 5 повторень (clearInterval).');
    }
  }, 1000);
}

const callbackBtnEl = document.getElementById('callback-btn');
const callbackOutputEl = document.getElementById('callback-output');
let lab5ClickCount = 0;

if (callbackBtnEl) {
  callbackBtnEl.addEventListener('click', () => {
    lab5ClickCount += 1;
    const msg = `Кнопку натиснуто ${lab5ClickCount} раз(ів)! Стрілочний callback спрацював.`;
    appLog(msg);
    if (callbackOutputEl) {
      callbackOutputEl.textContent = msg;
    }
  });
}

/* ============================================================================
   1.8. ПІДТЕМА «ПЕРЕБИРАЮЧІ МЕТОДИ МАСИВУ» (Варіант 5: завдання 1, 5, 9)
   ============================================================================ */
function runLab5Part8() {
  prepareTaskScreen('ЛР №5 — 1.8. Підтема «Перебираючі методи масиву» (Варіант 5: завдання 1, 5, 9)');

  /* Завдання 1. Перебір масиву за допомогою forEach() */
  appLog('=== Завдання 1 (forEach) ===');
  const studentsList = [
    { name: 'Назар', age: 20, group: 'ІА-44' },
    { name: 'Аліна', age: 19, group: 'ІА-44' },
    { name: 'Дмитро', age: 20, group: 'ІА-44' },
  ];
  studentsList.forEach((student) => {
    appLog(`Студент: ${student.name}, вік: ${student.age}, група: ${student.group}`);
  });

  /* Завдання 5. Пошук індексу елемента за допомогою findIndex() */
  appLog('\n=== Завдання 5 (findIndex) ===');
  const storeProducts = [
    { id: 101, name: 'Ноутбук Huawei', price: 32000 },
    { id: 102, name: 'Мишка бездротова', price: 950 },
    { id: 103, name: 'Монітор 27"', price: 11500 },
  ];
  const targetId = 102;
  const foundIndex = storeProducts.findIndex((item) => item.id === targetId);
  appLog(
    foundIndex !== -1
      ? `Індекс товару з id=${targetId}: ${foundIndex} (${storeProducts[foundIndex].name})`
      : `Товар з id=${targetId} не знайдено`
  );

  /* Завдання 9. Перетворення масиву за допомогою flatMap() */
  appLog('\n=== Завдання 9 (flatMap) ===');
  const studentsWithSubjects = [
    { name: 'Назар', subjects: ['Web-програмування', 'ТРПЗ'] },
    { name: 'Аліна', subjects: ['Бази даних', 'Комп’ютерні мережі'] },
    { name: 'Дмитро', subjects: ['Безпека інформаційних систем', 'IoT'] },
  ];
  const allSubjects = studentsWithSubjects.flatMap((student) => student.subjects);
  appLog('Загальний масив навчальних дисциплін:', allSubjects);
}

/* ============================================================================
   ПРАКТИЧНЕ ЗАВДАННЯ №2 (Фільтрація та перетворення даних петицій)
   ============================================================================ */
function runLab5Part9() {
  prepareTaskScreen('ЛР №5 — Завдання №2 (filter + map + деструктуризація)');

  const petitions = [
    { id: 1, title: 'Ремонт доріг', category: 'Транспорт', votes: 1200 },
    { id: 2, title: 'Нові автобуси', category: 'Транспорт', votes: 850 },
    { id: 3, title: 'Озеленення парків', category: 'Екологія', votes: 2150 },
  ];

  const popularTitles = petitions
    .filter(({ votes }) => votes >= 1000)
    .map(({ title, votes }) => `${title} (${votes} голосів)`);

  appLog('Усі петиції:', petitions);
  appLog('Популярні петиції (>= 1000 голосів):', popularTitles);
}