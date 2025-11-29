import http from "http";
// creating our server
const server = http.createServer((req,res) =>{
    console.log(req);
})


// listen on port 8000
server.listen(8000, () => console.log("server Up!")
)