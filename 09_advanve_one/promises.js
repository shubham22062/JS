const promiseOne = new Promise(function (resolve, reject) {
    //Do an async task

    // DB calls, crtypo,network


    setTimeout(function () {
        console.log('Async task is completed');
        resolve()
     },1000)
})

promiseOne.then(function () {
    console.log("promise consumed");
})


new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("async tas 2");
        resolve()
    },1000)
}).then(function () {
    console.log("Async 2 resolved");
})


const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({username:"Chai", email:"chai@example.com"})
    },1000)
})
    promiseThree.then(function (str) {
    console.log(str);
})

const promiseFour = new Promise(function (resolve, reject) {
    
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({ username: "Shubham", password: "Awasthi" })
            
        } else {
            reject('Error: Something Went wrong')
        }
    },1000)
})

promiseFour.then((user) => {
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
}).catch(function (error) {
    console.log(error);
}).finally(() => console.log("The promise is either resolved or rejexted"))


// catch the repsone using async await..

const promiseFive = new Promise(function (resolve,reject) {
    setTimeout(function(){
    let error = true
    if (!error) {
        resolve({username:'javaScript',password:'Awasthi'})
    } else {
        reject('Error : Js went wrong')
    }

    },1000)
});

async function consumePromiseFive() {
    try {
        const reponse = await promiseFive
        console.log(reponse);

    } catch (error) {
        console.log(error)
    }
}


consumePromiseFive()



// async function getAllUsers() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E:, error");
//     }
// }

// getAllUsers()


fetch('https://api.github.com/users/hiteshchoudhary')
    .then((response) => {
    return respsone.json()
    }).then((data)=>{
        console.log(data);
    }).catch((error) => {
        console.log(error)
    })

// promise.all
// yes this is also available, kuch reading aap b kro...