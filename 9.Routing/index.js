import http from "http"

const server = http.createServer((reg, res) => {
   // console.log(reg.url)

   if (reg.url === "/")
   {
   // res.end("<h1> HOME PAGE</h1>")
   res.writeHead(200, "OK", {"content-type" : "text/html"})
    res.end("<a href= '/contact'> CLICK CONTACT</a>")
   }else if (reg.url === "/about"){
    res.writeHead(200, "OK", {"content-type": "http/html"})
    res.end("<h2> ABOUT PAGE </h2>")

   }else if (reg.url === "/contact"){
      res.writeHead(200,"OK", {"content-type": "text/html"})
    res.end("<h3> ABOUT PAGE </h3>")
   }else{
      res.writeHead(404, "BAD", {"content-type" : "text/html"})
    res.end("404 page not found")
   }
})

server.listen(9000, () => console.log("server Up"))