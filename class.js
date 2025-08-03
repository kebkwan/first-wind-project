// JavaScript source cod
{
    class Person {
        constructor(name, age) {
            this.name = name;
            this.age = age;
        }

        speak() {
            console.log ('$(this.name) : hello!')

        }
    }

    const ellie = new Person('ellie', 20);
    console.log(ellie.name);
    console.log(ellie.age);

    class User {
        constructor(firstname, lastname, age) {
            this.firstname = firstname;
            this.lastname = lastname;
            this.age = age;
        }

        get age() {
            return this._age;
        }

        set age(value) {
            this._age = value;
        }
    }

    const user1 = new User('Steve', 'Job', 10);
    console.log(user1.age);

    class Article {
        static publisher = 'Dream Coding';
        constructor (articleNumber) {
         this.articleNumber = articleNumber;
        }

        static printPugblisher() {
        console.log(Article.publisher);
        }
    }

    const article1 = new Article(1);
    const article2 = new Article(2);
    console.log(Article.publisher);
    Article.printPugblisher();

}
