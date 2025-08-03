import { createServer } from "http";
import { Server } from "socket.io";
import app from "./app";
import { initializeSocketServer } from "./sockets/socket-init";

const PORT = process.env.PORT || 3000;

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: [
            "http://localhost:5173",
            "https://alexey-sevastynov.github.io",
            "https://alexey-sevastynov.github.io/meters-data",
        ],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    },
    transports: ["websocket"],
});

initializeSocketServer(io);

httpServer.listen(PORT, () => {
    console.log(`🚀 Socket.IO server is running on port ${PORT}`);
});
