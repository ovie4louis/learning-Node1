import * as fs from "fs/promises"
// create and write
try{
    await fs.writeFile("README.md", "Hello Node")
}catch(error){
    console.log(error)
}