import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import { Server, Socket } from 'socket.io';
import { createServer } from "http";

const app : Express = express();

app.use(cors({
    origin : "*",
    credentials : false
}));

app.use(express.json());
app.use(helmet());

const server = createServer(app);

const io = new Server(server, {
    cors : {
        origin : "*",
        credentials : false
    }
});

io.on('connection', async(socket : Socket)=>{
    socket.on('send_message', (msg: string) =>{
        console.log(msg)
    })
    console.log(socket)
});

export default server;