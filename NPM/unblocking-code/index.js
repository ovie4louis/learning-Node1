import fs from "fs"
console.log("start")
const result = fs.readFile("text.txt", "utf-8", (err, res) => {
    err? console.log(err): console.log(res)
    

})
console.log("end")