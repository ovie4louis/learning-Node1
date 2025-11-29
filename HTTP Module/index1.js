import http from "http"
// cREATE sERVER
const server = http.createServer((req, res) => {
   // res.setHeader("Content-Type", "text/html");
   // res.statusCode = 404
   //res.statusMessage = "BAD"
    res.write("<h1> HELLO NODE SERVER</h1>");
   
    
})

// LISTEN ON 8001

server.listen(8001, () => console.log("sever Up")
)




