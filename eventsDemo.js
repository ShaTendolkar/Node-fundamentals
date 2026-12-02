import { EventEmitter} from "events";

const eve = new EventEmitter();

eve.on("message", (data) => {   

    console.log("Message received: ", data);
})


eve.on("goodbye", (data) => {
    console.log("Message received: ", data);
})
eve.emit("message", "Hello, World!");
eve.emit("goodbye", "Goodbye, World!");

eve.on("error", (err) => {
    console.log("Error received: ", err);
})


eve.emit("error",  new Error("Something went wrong!"));