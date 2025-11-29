import * as fs from "fs/promises"

try{
    const ovie = await fs.stat("info.txt")
    console.log(ovie)
    console.log(ovie.isDirectory())

}catch(error){
    console.log(error)
}