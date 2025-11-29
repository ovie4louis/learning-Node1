import { error } from "console"
import * as fs from "fs/promises"

try{
    await fs.appendFile("README.md", " \nOVIE IS CODED")


}catch(error){
    console.log(error)
}