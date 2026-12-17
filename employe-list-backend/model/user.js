import mongoose from 'mongoose';

const userschema = new mongoose.Schema({
    name: {
        type : String,
        required : true,
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    
    number : {
        type : Number,
        required : true,
        unique : true
    },
    age : {
        type : Number,
        required : true
    },
    position : {
        type : String,
        required : true
    },
    department : {
        type : String,
        required : true
    },
    salary : {
        type : Number,
        required : true
    },
    address : {
        type : String,
        required : true
    }
})

        export default mongoose.model('User', userschema)