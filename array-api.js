// JavaScript source cod

    const arr1 = new Array();
    const fruits = ['apple', 'banna', 'orange'];
    const result = fruits.join();
    console.log(result);

    const fruits1 = 'apple, banna, orange';
    const result1 = fruits1.split(',');
    console.log(result1);

    const array = [1, 2, 3, 4, 5];
    const result2 = array.reverse();
    console.log(result2);

     class Student {
        constructor(name, age, enrolled, score) {
            this.name = name;
            this.age = age;
            this.enrolled = enrolled;
            this.score = score;
        }
    }
    const students = [
        new Student('A', 29, true, 100),
        new Student('B', 25, true, 83),
        new Student('C', 27, false, 90),
        new Student('D', 30, false, 95),
        new Student('E', 28, true, 78)
    ];
    const result3 = students.find((student) => student.score === 90); 
    console.log(result3);

    const result4 = students.filter((student) => student.enrolled);
    console.log(result4);

    const result5 = students.map((student) => student.score);
    console.log(result5);

    const result6 = students.some((student) => student.score < 70);
    console.log(result6);

console.clear();

const result7 = students.reduce((prev, curr) => {
    console.log('========================================');
    console.log(prev);
    console.log(curr);
    return prev + curr.score;
},0);

