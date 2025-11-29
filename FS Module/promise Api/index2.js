import * as fs from "fs/promises"
// remove directory
try{
    await fs.rmdir("C:\\node.js1\\couses")
    console.log("executed")
}catch(error){
    console.log(error)
}