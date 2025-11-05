const express = require("express")
const messagerouter = express.Router()
const {getMessage} = require('../Controller/messageController')

messagerouter.get('/messages/:currentUser/:userId', getMessage)


module.exports = messagerouter