import { Employee } from './Employee.js';

export class Manager extends Employee {
    constructor(name, age, isFullTime, department) {
        super(name, age, isFullTime);
        this._department = department;
    }

    get department() { return this._department; }
    set department(v) { this._department = v; }

    show() {
        super.show();
        console.log(`Отдел: ${this._department}`);
    }
}