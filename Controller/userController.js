const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const usermodel = require("../Model/usermodel")

const signupUser = async (req, res) =>{
    const { email, username, password, confirmpass } = req.body
    if (!email || !username || !password || !confirmpass) {
        return res.status(400).send({ message: "All fields are mandatory", status: false })
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format", status: false });
    }
    if (username.length < 5) {
        return res.status(400).json({ message: "Username is too short", status: false });
    }
    if (password.length  < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters", status: false });
    }
    if (password !== confirmpass) {
        return res.status(400).json({ message: "Passwords do not match", status: false });
    }
    try {
        const existingUser = await usermodel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email is already in use", status: false });
        }else{
            const hashedpassword = await bcrypt.hash(password, 10)
            const newUser = await usermodel.create({
                username,
                email,
                password: hashedpassword
            })
            return res.status(200).send({ message: "Sign up success", status: true })
            
        }

    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: "Server error", status: false })
        
    }
    
}

let secretkey = process.env.SECRETKEY
const login = async (req, res) =>{
    try {
        const {email, password} = req.body
    const existingUser = await usermodel.findOne({email: email})
    if (!existingUser) {
        return res.status(400).send({ message: "You are not a registered user", status: false })
        
    }else{
        const correctPassword = await bcrypt.compare(password, existingUser.password)
        if (!correctPassword) {
            res.status(402).send({ message: "Incorrect password", status: false })
            
        }else{
            const token = await jwt.sign({email}, secretkey, {expiresIn:"1day"})
            
            return res.status(200).send({ message: "Login success", status: true, token, existingUser })

        }
    }
    } catch (error) {
        return res.status(500).send({ message: "Network error", status: false })
        
    }
    
    
}
const verifyUser = async(req, res, next) =>{
    try {
    const {id} = req.params
    const token = req.headers.authorization.split(" ")[1]
    if (!token || !id) {
        return res.status(400).send({ message: "Invalid token/id", status: false })
    }
    const verified = jwt.verify(token, secretkey)
    
        
    if (!verified) {
        return res.status(401).send({ message: "jwt malformed", status: false })
    }
    const currentuser = await usermodel.findOne(({email:verified.email}))
    
    if(!currentuser){
        return res.status(403).send({ message: "User not found", status: false })
       
    }
    // req.user = currentuser
    const allUsers = await usermodel.find({ _id: { $ne: id } })
    if (!allUsers) {
        return res.status(404).send({ message: "Error fetching all users", status: false })
        
    }
    return res.status(200).send({ message: "token verified", status: true, currentuser, allUsers })
    } catch (error) {
        console.log(error);
        if (error) {
           return res.status(501).send({ message: "Something went wrong!!! Refresh page", status: false })
        }
        return res.status(500).send({ message: `Server error ${error.message}`, status: false })
    }
}
const getChat = async(req, res) =>{
    try {
        const {id} = req.params
        const oneUser = await usermodel.findById(id).select('-password')
        // console.log(oneUser);
        return res.status(200).send({ message: "Fetching successful", status: true, oneUser })
        // res.json(oneUser)

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error' });
    }
        
}

module.exports = {signupUser, login, verifyUser, getChat}