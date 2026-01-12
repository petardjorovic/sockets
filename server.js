const express = require('express');
const http = require('http');
const socketIO = require('socket.io');

const app = express();

const httpServer = http.createServer(app);

const io = socketIO(httpServer);

app.use(express.static('public'));

const users = new Set();

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join', (username) => {
        users.add(username);
        socket.username = username;

        // broadcast to all clients that a new user has joined
        io.emit('userJoined', username);

        // send updated user list to all clients
        io.emit('userList', Array.from(users));

    })

    socket.on('chatMessage', (data) => {
        // broadcast chat message to all clients
        io.emit('message', data);
    })

    socket.on('disconnect', () => {
        console.log('A user disconnected:', socket.id);

        users.forEach((username) => {
            if(username === socket.username){
                users.delete(username);

                // broadcast to all clients that a user has left
                io.emit('userLeft', username);

                // send updated user list to all clients
                io.emit('userList', Array.from(users));
            }
        })
    })
});

const PORT = 3000;

httpServer.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});