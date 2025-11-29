import { log } from "console"
import {URL} from "url"

const myUrl = new URL("https://www.example.com:8080/p/a/t/h?query=string#hash")
console.log(myUrl.hash);
console.log(myUrl.port = "2020");
console.log(myUrl.hostname);
console.log(myUrl.host);
//console.log(myUrl.href);
console.log(myUrl.protocol);



