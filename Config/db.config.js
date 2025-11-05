const mongoose = require('mongoose')

const dbconnect = async() =>{
    try {
        const connection = await mongoose.connect(process.env.URI)
        if (connection) {
            console.log("Connected to mongoose");
            
        }
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = dbconnect