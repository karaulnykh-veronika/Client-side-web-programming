'use strict';

// Создаем объект с днями недели
let week = {
    1: 'Понедельник',
    2: 'Вторник',
    3: 'Среда',
    4: 'Четверг',
    5: 'Пятница',
    6: 'Суббота',
    7: 'Воскресенье',

    // Метод для определения текущего дня
    showCurrentDay: function() {
        let day = new Date().getDay();

        if (day === 0) {
            day = 7;
        }

        console.log('Сегодня: ' + this[day]);
    }
};

// Вызываем метод
week.showCurrentDay();