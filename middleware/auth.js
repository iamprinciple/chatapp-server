const jwt = require("jsonwebtoken")
require('dotenv').config();
const secretkey = process.env.SECRETKEY
const auth = (req, res, next) =>{
    const token = req.headers.authorization.split(" ")[1]
    if (!token) {
        res.status(400).send({ message: "Invalid token", status: false })
    }
    try {
        const verified = jwt.verify(token, secretkey)
        console.log(verified);
        
        req.user = verified
    next()

    } catch (error) {
        console.log(error);
        
    }
    
}
module.exports = auth