import * as fs from "fs/promises"

// COPY file

try{
    await fs.copyFile("README.md", "info.txt")

}catch(error){
    console.log(error)

}