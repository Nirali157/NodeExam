const mongoose=require('mongoose')

const authSchema=mongoose.Schema({
    username:{
        type:String
    },
    password:{
        type:String
    }
})

const authModel=mongoose.model('auth1',authSchema)

module.exports=authModel
