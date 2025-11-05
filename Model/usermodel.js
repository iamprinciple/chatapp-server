const mongoose = require("mongoose")

const userschema = mongoose.Schema({
    username: { type: String, required: true},
    email: { type: String, required: true, unique: true },
    image: {
        type: String, 
        default: 'https://m.media-amazon.com/images/I/41ONa5HOwfL.jpg'
    },
    password: { type: String, required:true },
    profileImage:{ type:String },
},{timestamps:true})

const usermodel = mongoose.model("all_users", userschema)



module.exports = usermodel