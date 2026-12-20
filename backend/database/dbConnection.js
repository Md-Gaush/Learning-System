const mongoose = require('mongoose')


const connectDb = async()=>{
    await mongoose.connect(process.env.MONN_CONN).then((res)=>{
        console.log("db connected")
    }).catch((error)=>{
        console.error(error)
    })
}

module.exports = connectDb