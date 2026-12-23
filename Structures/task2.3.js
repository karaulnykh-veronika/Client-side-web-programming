'use strict';

// Создаем ассоциативный массив
let dictionary = {
    привет: 'hello',
    пока: 'bye',
    спасибо: 'thank you',
    пожалуйста: 'please'
};

// Создаем функцию перевода
function translate(word) {
    if (dictionary[word] !== undefined) {
        return dictionary[word];
    } else {
        return 'Перевод не найден';
    }
}

// Проверяем работу функции
console.log(translate('привет'));
console.log(translate('спасибо'));
console.log(translate('пока'));
console.log(translate('машина'));