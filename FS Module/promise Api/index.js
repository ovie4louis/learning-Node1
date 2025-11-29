import { error, log } from "console"
import * as fs from "fs/promises"
// create directory/folder
try{
    await fs.mkdir("c:\\node.js1\\couses\\redux", { recursive : true})
    console.log("folder created ...")

}catch(error){
    console.log(error)
}