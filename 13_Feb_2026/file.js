const fetchData = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve("Data fetched successfully");
    } else {
        reject("Failed to fetch data");
    }
});

fetchData
    .then((result) => {
        console.log(result);
    })
    .catch((err) => {
        console.log("error:", err);
    });

const login = () => {
    return Promise.resolve("Successfully login");
}

const getUser = () => {
    return Promise.resolve("user");
}

const getUserName = () => {
    return Promise.resolve("username");
}

login()
    .then(getUser)
    .then(getUserName)
    .then(console.log)
    .catch((err) => console.log(err))

Promise.resolve(10)
    .then((x) => x+10)
    .then((x) => x+10)
    .then(console.log);

const sample = async () => {
    console.log("started");
    await fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json));
    console.log("ended");
}

console.log("started 1")
sample();
console.log("started 2")
