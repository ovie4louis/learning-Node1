import EventEmitter from "events";

const customEvent = new EventEmitter();

customEvent.on("response", (name, id) =>
{
    console.log(`user : ${name} id: ${id}`)
})

customEvent.emit("response", "ovie", 34);
customEvent.emit("response", "emma", 12)