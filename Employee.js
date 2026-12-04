export class Employee {
    constructor(name, age, isFullTime) {
        this._name = name;
        this._age = age;
        this.isFullTime = isFullTime;
    }

    get name() { return this._name; }
    set name(v) { this._name = v; }

    get age() { return this._age; }
    set age(v) { this._age = v; }

    show() {
        console.log(`Имя: ${this._name}, Возраст: ${this._age}, Полная занятость: ${this.isFullTime}`);
    }

    delete() {
        this._name = null;
        this._age = null;
        this.isFullTime = null;
        console.log("Сотрудник удален");
    }

    copy() { return this; }

    _calculateBonus() {
        return this.isFullTime ? "Бонус 20%" : "Бонус 0%";
    }

    static clone(emp) {
        return new Employee(emp.name, emp.age, emp.isFullTime);
    }
}