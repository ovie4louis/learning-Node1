import { error } from "console"
import * as fs from "fs/promises"

//read content of the file

try{
    const files = await fs.readdir("c:\\mode")
    for(const file of files) {
        console.log(file)
    }

}catch (error){
    console.log(error)

}