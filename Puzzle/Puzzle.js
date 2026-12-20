
'use strict';

// Размеры картинки и пазла
let size = 50;
let columns = 9;
let rows = 6;

// Игровые области
let piecesBlock = document.getElementById('pieces');
let boardBlock = document.getElementById('board');

// Массив для хранения частей картинки
let pieces = [];

// Игровое поле
for (let i = 0; i < rows * columns; i++) {
    let cell = document.createElement('div');

    cell.classList.add('cell');

    boardBlock.append(cell);
}

// Создаем массив с номерами частей картинки
let numbers = [];

for (let i = 0; i < rows * columns; i++) {
    numbers.push(i);
}

// Перемешиваем части картинки
numbers.sort(function() {
    return Math.random() - 0.5;
});

// Создаем части картинки
for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];

    let piece = document.createElement('div');

    piece.classList.add('piece');
    piece.draggable = true;
    piece.dataset.number = number;

    let x = (number % columns) * size;
    let y = Math.floor(number / columns) * size;

    piece.style.backgroundImage = "url('pug.jpg')";
    piece.style.backgroundSize = '450px 300px';
    piece.style.backgroundPosition = '-' + x + 'px -' + y + 'px';

    piecesBlock.append(piece);
}

// Запоминаем выбранную часть картинки
let selectedPiece = null;

// Начало перетаскивания
document.addEventListener('dragstart', function(event) {
    if (event.target.classList.contains('piece')) {
        selectedPiece = event.target;
    }
});

// Разрешаем перетаскивание на игровое поле
boardBlock.addEventListener('dragover', function(event) {
    event.preventDefault();
});

// Разрешаем перетаскивание в левую область
piecesBlock.addEventListener('dragover', function(event) {
    event.preventDefault();
});

// Перемещаем часть на игровом поле
boardBlock.addEventListener('drop', function(event) {
    event.preventDefault();

    if (selectedPiece === null) {
        return;
    }

    let targetCell = event.target;

    // Если отпустили на другой фрагмент, ищем его ячейку
    if (targetCell.classList.contains('piece')) {
        targetCell = targetCell.parentElement;
    }

    // Проверяем, что это ячейка игрового поля
    if (!targetCell.classList.contains('cell')) {
        return;
    }

    // Проверяем, свободна ли ячейка
    if (targetCell.children.length > 0) {
        return;
    }

    // Перемещаем фрагмент в ячейку
    targetCell.append(selectedPiece);

    selectedPiece = null;
});

// Возвращаем часть картинки в левую область
piecesBlock.addEventListener('drop', function(event) {
    event.preventDefault();

    if (selectedPiece === null) {
        return;
    }

    // Перемещаем фрагмент обратно
    piecesBlock.append(selectedPiece);

    selectedPiece = null;
});
