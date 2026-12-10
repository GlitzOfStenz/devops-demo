const http = require("http");

const requests = new Map();

const LIMIT = 5;

const WINDOW_MS = 60*1000;
//60 seconds for 1 min and for 1 sec = 1000 milliseconds 
// so 60*1000

const server = http.createServer((req,res)=>{ 
    
    const ip = req.socket.remoteAddress;

    const currentTime = Date.now();

    let data = requests.get(ip);

    if (!data || currentTime - data.startTime >= WINDOW_MS) {
    data = {
        count: 0,
        startTime: currentTime
    };
    }

    if(data.count >= LIMIT){
        res.writeHead(429, {
            "Content-Type":"text/plain"
        });

        res.end("Two Many Requests! Please try again later.");

        return;
    }

    data.count++;

    requests.set(ip,data);

    console.log("CLient IP:",ip);
    
    console.log("Request Count:",data.count);

    res.writeHead(200,{
        "Content-Type":"text/plain"
    });

    res.end("request received successfully"); //it will be visible in browser
})

server.listen(3000,()=>{
    console.log("Server running on port 3000"); //it will be visible in vs code terminal
})

//console.log() - vs code termianl
//res.writeHead() - status and headers
//res.end() - broswer response body

// new Map() - creates a map
//set() - stores a value
//get() - retrieves a value

//429 – Too Many Requests.

//200 - request successful
//400 - bad request
//401 - unauthorized
//404 - not found
//500 - internal server error