const messageModel = require('../Model/messagemodel')

const getMessage = async(req, res) =>{
    const { currentUser, userId } = req.params;

    try {
        const allMessages = await messageModel.find({
        $or: [
            { senderId: currentUser, receiverId: userId },
            { senderId: userId, receiverId: currentUser },
        ]
        }).sort({timestamp: 1})
        console.log("All messages", allMessages);
        return res.status(200).send({ message: "Fetching successful", status: true, allMessages })
      
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: `Internal server error ${error.message}`, status: false })

    }
}

module.exports = {getMessage}