import path from "path"

console.log(path.basename("c:\\node\\ovie.js"))
// to remove extension

console.log(path.basename("c:\\node\\app.js", ".js"))

// print the directory name
 
console.log(path.dirname("c:\\node\\ovie\\app.js"))

// print extension

console.log(path.extname("c:\\node\\index.js"))

// join path

console.log(path.join("c:", "node", "ovie", "index.js"))

// go up

console.log(path.join("C:", "node", "try", "OverconstrainedError",".."))