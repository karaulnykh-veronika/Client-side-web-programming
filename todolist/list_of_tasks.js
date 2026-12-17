'use strict';

// Массив задач
let tasks = [
    { id: 1, description: 'Задача 1', completed: false, priority: true },
    { id: 2, description: 'Задача 2', completed: true, priority: true },
    { id: 3, description: 'Задача 4', completed: false, priority: false },
    { id: 4, description: 'Задача 8', completed: true, priority: false },
    { id: 5, description: 'Задача 9', completed: true, priority: false },
    { id: 6, description: 'Задача 10', completed: false, priority: true }
];

let editId = null;

// Получаем элементы страницы
let taskList = document.getElementById('taskList');
let taskCard = document.getElementById('taskCard');
let taskForm = document.getElementById('taskForm');
let taskDescription = document.getElementById('taskDescription');
let taskPriority = document.getElementById('taskPriority');

let addButton = document.getElementById('addButton');
let cancelButton = document.getElementById('cancelButton');


// Вывод списка задач
function showTasks() {
    taskList.innerHTML = '';

    tasks.forEach(function(task) {
        let row = document.createElement('li');
        row.className = 'task-row';

        if (task.completed) {
            row.classList.add('completed');
        }

        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-check';
        checkbox.checked = task.completed;

        checkbox.addEventListener('change', function() {
            task.completed = checkbox.checked;
            showTasks();
        });

        // Приоритет
        let priority = document.createElement('span');
        priority.className = 'priority-mark';

        if (task.priority) {
            priority.textContent = 'ϟ';
        } else {
            priority.classList.add('empty');
        }

        // Название задачи
        let name = document.createElement('span');
        name.className = 'task-name';
        name.textContent = task.description;

        // Кнопки
        let actions = document.createElement('div');
        actions.className = 'row-actions';

        let editButton = document.createElement('button');
        editButton.className = 'icon-button';
        editButton.textContent = '✎';
        editButton.title = 'Редактировать';

        editButton.addEventListener('click', function() {
            openCard(task.id);
        });

        let deleteButton = document.createElement('button');
        deleteButton.className = 'icon-button';
        deleteButton.textContent = '▤';
        deleteButton.title = 'Удалить';

        deleteButton.addEventListener('click', function() {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);
        row.append(checkbox, priority, name, actions);

        taskList.append(row);
    });
}


// Открытие карточки задачи
function openCard(id) {
    editId = id;

    if (id === null) {
        taskDescription.value = '';
        taskPriority.checked = false;
    } else {
        let task = tasks.find(function(item) {
            return item.id === id;
        });

        taskDescription.value = task.description;
        taskPriority.checked = task.priority;
    }

    taskCard.classList.add('visible');
    taskDescription.focus();
}


// Закрытие карточки
function closeCard() {
    taskCard.classList.remove('visible');
    editId = null;
    taskForm.reset();
}


// Сохранение задачи
taskForm.addEventListener('submit', function(event) {
    event.preventDefault();

    let description = taskDescription.value.trim();

    if (description === '') {
        taskDescription.focus();
        return;
    }

    if (editId === null) {
        let newTask = {
            id: Date.now(),
            description: description,
            completed: false,
            priority: taskPriority.checked
        };

        tasks.push(newTask);

    } else {
        let task = tasks.find(function(item) {
            return item.id === editId;
        });

        task.description = description;
        task.priority = taskPriority.checked;
    }

    showTasks();
    closeCard();
});


// Удаление задачи
function deleteTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    showTasks();
}


// Кнопка добавления
addButton.addEventListener('click', function() {
    openCard(null);
});


// Кнопка отмены
cancelButton.addEventListener('click', function() {
    closeCard();
});


// Первоначальный вывод задач
showTasks();