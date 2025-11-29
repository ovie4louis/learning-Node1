import fs from "fs"

console.log("Start")
const result = fs.readFileSync("text.txt")
console.log(result.toString());

console.log("End")