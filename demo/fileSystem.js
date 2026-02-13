import fs from "fs";

console.log(fs.readFileSync("file.txt","utf-8"));
fs.writeFileSync("file.txt","New Written Content");
console.log(fs.readFileSync("file.txt","utf-8"));
fs.appendFileSync("file.txt","\nAppended Content");
console.log(fs.readFileSync("file.txt","utf-8"));