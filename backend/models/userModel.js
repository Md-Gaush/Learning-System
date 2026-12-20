const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        trim: true,
        required:true
    },
    email:{
        type:String,
        required:true,
        trim: true,
        unique: true, 
    },
    password:{
        type:String,
        trim: true,
        required:true
    },
    role:{
        type:String,
        enum:['student','instructor'],
        trim: true,
        default:"student"
    },
    enrolledCourses:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course"
        }
    ],
    photoUrl:{
        type:String,
        trim: true,
        default:""
    }
},{timestamps:true})

const User = mongoose.model("User",userSchema)

module.exports = User;