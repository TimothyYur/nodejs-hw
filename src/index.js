import fs from 'node:fs';
//Робочий файл - src/index.js


// приклад без кодування
const buffer = fs.readFileSync('src/index.js');
console.log(buffer); // <Buffer 48 65 6c 6c 6f ...>

// приклад із кодуванням
const data = fs.readFileSync('src/index.js', 'utf8');
console.log('Вміст файлу:', data); // "Hello"

