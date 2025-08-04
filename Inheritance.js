// class Animal {
//     constructor(name) {
//         this.name = name;
//     }

//     eat() {
//         console.log(`${this.name} Sedang Makan.`);
//     }
// }

// class Cat extends Animal {
//     constructor(name, color) {
//         super(name);
//         this.color = color;
//     }
//     meow() {
//         console.log(`${this.name} si ${this.color} sedang mengeong.`);
//     }
// }

// const cat = new Cat("Kitty", "item");
// cat.eat();
// cat.meow();

// class Animal {
//     constructor(name) {
//         this.name = name;
//     }

//     speak() {
//         console.log(`${this.name} bersuara.`);
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log(`${this.name} menggonggong.`);
//     }
// }

// class Bird extends Animal {
//     fly() {
//         console.log(`${this.name} sedang terbang.`);
//     }
// }

// const dog1 = new Dog("Rasyah hAMa");
// dog1.speak();
// dog1.bark();

// const bird1 = new Bird("William");
// bird1.speak();
// bird1.fly();


class Employee {
    constructor(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
}

class Manager extends Employee {
    constructor(name, position, salary, department) {
        super(name, position, salary);
        this.department = department;
    }

    lead() {
        console.log(`${this.name} memimpin departemen ${this.department}`);
    }
}

const emp1 = new Employee("RASYAH", "Staff HAMA", 5000);
const mgr1 = new Manager("RYU KINTARO", "Manager", 100000, "Keuangan");

console.log(emp1);
console.log(mgr1);
mgr1.lead();

