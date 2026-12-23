'use strict';

// Создаем объект с предметами
let subjects = {
    list: 'Математика,Информатика,Физика,История',

    // Метод добавления предмета
    addSubject: function(subject) {
        let arr = this.list.split(',');

        if (!arr.includes(subject)) {
            arr.push(subject);
            this.list = arr.join(',');
            console.log('Предмет добавлен: ' + subject);
        } else {
            console.log('Такой предмет уже есть');
        }
    },

    // Метод удаления предмета
    removeSubject: function(subject) {
        let arr = this.list.split(',');
        let index = arr.indexOf(subject);

        if (index !== -1) {
            arr.splice(index, 1);
            this.list = arr.join(',');
            console.log('Предмет удален: ' + subject);
        } else {
            console.log('Такого предмета нет');
        }
    }
};

// Проверяем добавление
subjects.addSubject('Биология');

// Проверяем повторное добавление
subjects.addSubject('Физика');

// Проверяем удаление
subjects.removeSubject('История');

// Выводим итоговый список
console.log('Список предметов: ' + subjects.list);