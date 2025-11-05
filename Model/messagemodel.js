const mongoose = require('mongoose')

const messageSchema = mongoose.Schema({
  senderId: { type:String },
  receiverId: { type:String },
  text: { type:String, required: true },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const messageModel = mongoose.model('Message', messageSchema);
 
 
module.exports = messageModel