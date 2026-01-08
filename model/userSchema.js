const mongoose = require('mongoose')
const {Schema} = mongoose

const userSchema = new Schema({
    fristName:{
        type: String,
        required: true
    },
    lestName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    }
})

module.exports=mongoose.model('userList', userSchema)