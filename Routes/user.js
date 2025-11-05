const express = require("express")

const userrouter = express.Router()
const {signupUser, login, verifyUser, getChat} = require("../Controller/userController")
// const auth = require("../middleware/auth")

userrouter.post('/signup', signupUser)
userrouter.post('/login', login)
userrouter.get('/verify/:id', verifyUser)
userrouter.get('/chat/:id', getChat)

module.exports = userrouter