'use strict';

// Создаем объект персонал
let personnel = {
    директор: 'Иван',
    менеджер: 'Алексей',
    программист: 'Дмитрий'
};

// Создаем копию объекта
let personnel2 = Object.assign({}, personnel);

// Меняем имена во второй копии
personnel2.директор = 'Сергей';
personnel2.менеджер = 'Андрей';
personnel2.программист = 'Михаил';

// Преобразуем объекты в строки и выводим
console.log('Первый персонал:\n' + JSON.stringify(personnel, null, 2));

console.log('Второй персонал:\n' + JSON.stringify(personnel2, null, 2));