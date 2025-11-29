import * as fs from "fs"

//create directory

fs.mkdir("c:\\louisnode", function(error){
    if (error) throw error
    console.log("directory created....")
})