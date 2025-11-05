const messageModel = require('../Model/messagemodel')

module.exports = function (io) {
    io.on('connection', (socket) => {
        console.log('User connected', socket.id);

        socket.on('joinRoom', ({ senderId, receiverId }) => {
            // console.log('Join room:', socket.id);
            const roomId = [senderId, receiverId].sort().join('_');
            console.log(roomId);
            socket.join(roomId);
        })

        socket.on('sendMessage', async ({ senderId, receiverId, text }) => {
            // console.log('Sending message:', socket.id);
            try {
                const message = await messageModel.create({ 
                senderId,
                receiverId,
                text
            });
                console.log("One message", message);
                const roomId = [senderId, receiverId].sort().join('_');
                io.to(roomId).emit('receiveMessage', message);
            } catch (error) {
                console.log(error);
                
            }

            
        });

        socket.on('disconnect', () => {
            // console.log('Socket disconnected:', socket.id);
        });
    })

}