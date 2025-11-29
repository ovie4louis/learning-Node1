import { error } from "console";
import * as fs from "fs";

fs.mkdir("c:\\ovienode", (error)=> {
    if (error) throw error
    console.log("folder created ...")
})