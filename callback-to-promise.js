// JavaScript source code
console.log('1');

setTimeout( () => console.log('2'), 1000);

console.log('3');

//Syucchronous callback

function printImmediately(print) {
    print();
}

printImmediately(() => console.log('hello'));

//Asynmchronous callback

function printWithDelay(print, timeout) {
    setTimeout(print, timeout);
}

printWithDelay(() => console.log("async callback"), 2000);

class UserStorage {
    loginUser(id, password) {
        return new Promise((promise, resolve) => {
            setTimeout(() => {
                if(
                    (id === 'ellie' && password === 'dream') ||
                    (id === 'coder'  && password === 'academy')
                  ) {
                    promise(id);
                  } else {
                    resolve(new Error('not found'));
                  }
             }, 2000);
        });      
    }

    getRoles(user) {
        return new Promise((promise, resolve) => {
            setTimeout(() => {
                if(user === 'ellie') {
                     promise({ name: 'ellie', role: 'admin'});
              } else {
                    resolve(new Error('not access'));
              }
            }, 1000);
        });   
    }
}

const userStorage = new UserStorage();
const id = prompt('enter your id :');
const password = prompt('enter your password :');
userStorage.loginUser(id, password) //
.then(user => userStorage.getRoles(user))
.then(users => alert('Hello ${users.name}, you have a ${users.role} role'))
.catch(console.log);
