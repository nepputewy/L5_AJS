import { Manager } from './Manager.js';
let workers = [
    new Manager("Иван", 30, true, "IT"),
    new Manager("Анна", 25, false, "HR")
];
console.log("=== Сотрудник 1 ===");
workers[0].show();
console.log("=== Сотрудник 2 ===");
workers[1].show();