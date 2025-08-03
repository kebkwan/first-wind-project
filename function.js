// JavaScript source cod
{
    function changeName(obj) {
        obj.name = "coder";
    }

    const ellie = { name : "ellie" };
    changeName(ellie);
    console.log(ellie);

    function showMessage(message, from = 'unknown') {
        console.log('${message} by ${from]');
    }

    showMessage('hi');

    function printAll(...args) {
        for (let i = 0; i < args.lenght; i++) {
            console.log(args[i]);
        }

        for (const arg of args) {
            console.log(arg);
        }
    }

    printAll('dream', 'coding', 'ellie');

    function randomQuiz(answer, printYes, printNo) {
        if (answer == 'love you') {
            printYes();
        } else {
            printNo();
        }
    };

    const printYes = function () {
        console.log('yes!');
    }

    const printNo = function () {
        console.log('No!');
    };

    randomQuiz('love you', printYes, printNo);
    randomQuiz('wrong', printYes, printNo);

    const simplePrint = () => console.log('simplePrint');
    const add = (a, b) => a + b;
    const simpleMultiply = (a, b) => {
        return a * b;
    };

}
