'use strict';

// Преобразуем строку
function changeString(str) {
    let words = str.split('-');

    let result = words[0];

    for (let i = 1; i < words.length; i++) {
        result += words[i].at(0).toUpperCase() + words[i].slice(1);
    }

    return result;
}

let text = 'background-color';

console.log(changeString(text));