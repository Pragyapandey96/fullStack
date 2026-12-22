function sum(a, b) {
    return a+b
}
let ans = sum("20", 30);
console.log(ans);


const fs = require("fs");

const data = fs.readFileSync("a.txt", "utf-8")
const data2 = fs.readFileSync("b.txt", "utf-8")
console.log(data);
console.log(data2);