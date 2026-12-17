'use strict';

// Размер поля и количество мин
let size = 12;
let minesCount = 20;

// Игровое поле и состояние игры
let field = [];
let firstClick = true;
let gameOver = false;
let selectedRow = 0;
let selectedCol = 0;
let openedCount = 0;
let flagsCount = 0;

// Элементы страницы
let board = document.getElementById('board');
let minesLeft = document.getElementById('minesLeft');
let gameMessage = document.getElementById('gameMessage');
let restartButton = document.getElementById('restartButton');


// Создание пустого поля
function createField() {
    field = [];

    for (let i = 0; i < size; i++) {
        field[i] = [];

        for (let j = 0; j < size; j++) {
            field[i][j] = {
                mine: false,
                opened: false,
                flagged: false,
                number: 0
            };
        }
    }
}


// Расстановка мин после первого хода
function placeMines(row, col) {
    let count = 0;

    while (count < minesCount) {
        let randomRow = Math.floor(Math.random() * size);
        let randomCol = Math.floor(Math.random() * size);

        // Первая открытая клетка и её соседи остаются безопасными
        if (Math.abs(randomRow - row) <= 1 &&
            Math.abs(randomCol - col) <= 1) {
            continue;
        }

        if (field[randomRow][randomCol].mine === false) {
            field[randomRow][randomCol].mine = true;
            count++;
        }
    }

    // Подсчёт мин вокруг каждой клетки
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (field[i][j].mine === false) {
                field[i][j].number = countMines(i, j);
            }
        }
    }
}


// Подсчёт мин вокруг клетки
function countMines(row, col) {
    let count = 0;

    for (let i = row - 1; i <= row + 1; i++) {
        for (let j = col - 1; j <= col + 1; j++) {
            if (i >= 0 && i < size && j >= 0 && j < size) {
                if (field[i][j].mine) {
                    count++;
                }
            }
        }
    }

    return count;
}


// Создание игрового поля на странице
function drawField() {
    board.innerHTML = '';

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            let cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = i;
            cell.dataset.col = j;

            let current = field[i][j];

            if (current.opened) {
                cell.classList.add('opened');

                if (current.mine) {
                    cell.classList.add('mine');
                    cell.textContent = '✹';
                } else if (current.number > 0) {
                    cell.textContent = current.number;
                    cell.classList.add('number-' + current.number);
                }
            } else if (current.flagged) {
                cell.classList.add('flagged');
                cell.textContent = '⚑';
            }

            if (i === selectedRow && j === selectedCol) {
                cell.classList.add('selected');
            }

            cell.addEventListener('click', function() {
                 selectedRow = i;
                selectedCol = j;
                makeStep(i, j, 'open');
});

cell.addEventListener('contextmenu', function(event) {
    event.preventDefault();
    selectedRow = i;
    selectedCol = j;
    makeStep(i, j, 'flag');
});

            board.append(cell);
        }
    }

    minesLeft.textContent = minesCount - flagsCount;
}

// Отправка события очередного хода
function makeStep(row, col, action) {
    if (gameOver) {
        return;
    }

    let cell = field[row][col];

    if (action === 'open' && (cell.opened || cell.flagged)) {
        return;
    }

    // Начало игры при первом ходе
    if (firstClick && action === 'open') {
        document.dispatchEvent(new CustomEvent('mine.start', {
            detail: {
                row: row,
                col: col
            }
        }));
    }

    // Событие очередного хода
    document.dispatchEvent(new CustomEvent('mine.step', {
        detail: {
            row: row,
            col: col,
            action: action
        }
    }));
}
// Открытие клетки
function openCell(row, col) {
    if (gameOver) {
        return;
    }

    let cell = field[row][col];

    if (cell.opened || cell.flagged) {
        return;
    }

    cell = field[row][col];

    if (cell.mine) {
    cell.opened = true;

    document.dispatchEvent(new CustomEvent('mine.end', {
        detail: {
            result: 'lose'
        }
    }));

    return;
}

    openEmptyCells(row, col);
    drawField();
    checkWin();
}


// Открытие пустых клеток и соседних клеток
function openEmptyCells(row, col) {
    if (row < 0 || row >= size || col < 0 || col >= size) {
        return;
    }

    let cell = field[row][col];

    if (cell.opened || cell.flagged || cell.mine) {
        return;
    }

    cell.opened = true;
    openedCount++;

    if (cell.number === 0) {
        for (let i = row - 1; i <= row + 1; i++) {
            for (let j = col - 1; j <= col + 1; j++) {
                if (i >= 0 && i < size && j >= 0 && j < size) {
                    openEmptyCells(i, j);
                }
            }
        }
    }
}


// Установка/снятие флажка
function changeFlag(row, col) {
    if (gameOver) {
        return;
    }

    let cell = field[row][col];

    if (cell.opened) {
        return;
    }

    if (cell.flagged) {
        cell.flagged = false;
        flagsCount--;
    } else {
        if (flagsCount >= minesCount) {
            return;
        }

        cell.flagged = true;
        flagsCount++;
    }

    drawField();
}


// Показ всех мин после проигрыша
function showAllMines() {
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            if (field[i][j].mine) {
                field[i][j].opened = true;
            }
        }
    }

    drawField();
}


// Проверка победы
function checkWin() {
    if (openedCount === size * size - minesCount) {
        document.dispatchEvent(new CustomEvent('mine.end', {
            detail: {
                result: 'win'
            }
        }));
    }
}


// Управление с клавиатуры
document.addEventListener('keydown', function(event) {
    if (gameOver) {
        return;
    }

    if (event.key === 'ArrowUp') {
        if (selectedRow > 0) {
            selectedRow--;
        }
    } else if (event.key === 'ArrowDown') {
        if (selectedRow < size - 1) {
            selectedRow++;
        }
    } else if (event.key === 'ArrowLeft') {
        if (selectedCol > 0) {
            selectedCol--;
        }
    } else if (event.key === 'ArrowRight') {
        if (selectedCol < size - 1) {
            selectedCol++;
        }
    } else if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();

        if (event.ctrlKey) {
    makeStep(selectedRow, selectedCol, 'flag');
} else {
    makeStep(selectedRow, selectedCol, 'open');
}

        return;
    } else {
        return;
    }

    drawField();
});


// Начало новой игры
function newGame() {
    createField();

    firstClick = true;
    gameOver = false;
    selectedRow = 0;
    selectedCol = 0;
    openedCount = 0;
    flagsCount = 0;

    gameMessage.textContent = 'Удачи!';
    drawField();
}

 // Обработчик начала игры
document.addEventListener('mine.start', function(event) {
    placeMines(event.detail.row, event.detail.col);
    firstClick = false;
});


// Обработчик очередного хода
document.addEventListener('mine.step', function(event) {
    let row = event.detail.row;
    let col = event.detail.col;
    let action = event.detail.action;

    if (gameOver) {
        return;
    }

    if (action === 'open') {
        openCell(row, col);
    } else if (action === 'flag') {
        changeFlag(row, col);
    }
});


// Обработчик завершения игры
document.addEventListener('mine.end', function(event) {
    if (gameOver) {
        return;
    }

    gameOver = true;

    if (event.detail.result === 'win') {
        gameMessage.textContent = 'Вы выиграли!';
    } else {
        gameMessage.textContent = 'Вы проиграли!';
        showAllMines();
    }
});



// Кнопка новой игры
restartButton.addEventListener('click', function() {
    newGame();
});

// Запуск игры при открытии страницы
newGame();




