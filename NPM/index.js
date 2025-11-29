import http from "http"

const server = http.createServer((req, res) => {
    res.writeHead(200, "OK", {"content-type" : "text/html"})
    res.write("<h1> from node server  by OVIE</h1>")
})

server.listen(8005, () => console.log("server Up!")
)