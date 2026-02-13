// // Yes, this is correct! It demonstrates asynchronous vs synchronous (blocking) JavaScript.
// // "start js" logs first.
// // setTimeout schedules "second" after 1 second.
// // "third" logs immediately.
// // The for loop blocks execution and logs index 0-9 synchronously.
// // The last setTimeout schedules "unblock code" for after 2 seconds.

// console.log("start js");
// setTimeout(()=>{
//     console.log("second")
// },1000);
// console.log("third");

// // Blocking Code
// for(let i=0;i<10;i++){
//     console.log("index:",i);
// }

// // Unblocking
// setTimeout(()=>{
//     console.log("unblock code");
// },500);

// import {mul} from "./utils.js";
// import {add} from "./functions/function.js";

// export const addition = "Addition of two numbers is: ";

// console.log(mul(2,3));
// console.log(add(2,3));

// import fs from "fs";
// import path from "path";

// const filepath = path.resolve("file.txt"); 
// const filedir = path.dirname(filepath);     
// const extname = path.extname(filepath);     

// console.log("Absolute path:", filepath);
// console.log("Directory:", filedir);
// console.log("Extension:", extname);

// const content = fs.readFileSync(filepath, "utf-8");
// console.log("File content:", content);

// const {add,mul} = require("./utils");

// console.log("add:",add(1,2));
// console.log("mul:",mul(10,2));

const a = () => {
    b();
    console.log("a:");
}

const b = () => {
    console.log("b ~ init:");
    setTimeout(()=>{
        console.log("b~First:");
    },0);
    setTimeout(()=>{
        console.log("b~Second:");
    },0);
    Promise.resolve().then(() => {
        console.log("b~Promise Portion:");
    });
    console.log("b~ended");

}

a();
console.log("ended");

// Demonstrating microtasks and macrotasks in Node.js

console.log("=== Microtasks and Macrotasks Demo ===");

console.log("script start");

// Macro task (setTimeout)
setTimeout(() => {
    console.log("setTimeout macro task");
}, 0);

// Microtask (Promise)
Promise.resolve().then(() => {
    console.log("Promise microtask");
});

// Macro task (setImmediate, Node.js specific)
if (typeof setImmediate !== 'undefined') {
    setImmediate(() => {
        console.log("setImmediate macro task");
    });
}

// Microtask (process.nextTick, Node.js specific)
if (typeof process !== 'undefined' && typeof process.nextTick === 'function') {
    process.nextTick(() => {
        console.log("process.nextTick microtask");
    });
}

console.log("script end");

