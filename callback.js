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
    loginUser(id, password, onSuccess, onError) {
        setTimeout(() => {
            if(
                (id === 'ellice' && password === 'dream') ||
                (id === 'coder'  && password === 'academy')
              ) {
                  onSuccess(id);
              } else {
                 onError(new Error('not found'));
              }
         }, 2000);
    }

    getRoles(user, onSuccess, onError) {
        setTimeout(() => {
            if(user === 'ellie') {
                 onSuccess({ name: 'ellie', role: 'admin'});
          } else {
                onError(new Error('not access'));
          }
        }, 1000);
    }
}

const userStorage = new UserStorage();
const id = prompt('enter your id :');
const password = prompt('enter your password :');
userStorage.loginUser(id, password,
    (user) => {
        userStorage.getRoles(
            user,
            (id) => {
                alert('Hello ${userWithRole.name}, you have a ${userWithRole.role} role');
            },
            (error) => {
                console.log(error);
            }
        );
    },
    (error) => {
        console.log(error);
    }
);