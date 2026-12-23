'use strict';

// Исходный массив
let numbers = [9, 8, 7, 6, 5, 4, 3, 2, 1];

// Создаем первую копию с помощью slice()
let firstCopy = numbers.slice();

// Создаем вторую копию с помощью spread
let secondCopy = [...numbers];

// Переворачиваем первую копию
firstCopy.reverse();

// Сортируем вторую копию по возрастанию
secondCopy.sort(function(a, b) {
    return a - b;
});

// Выводим все массивы
console.log('Исходный массив:', numbers);
console.log('Первая копия:', firstCopy);
console.log('Вторая копия:', secondCopy);