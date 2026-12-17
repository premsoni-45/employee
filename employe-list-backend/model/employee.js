import mongoose from "mongoose";

const employeeschema = new mongoose.Schema({
    name: {
        type : String,
        required : true,
    },
    email:{
        type : String,
        required : true,
        unique : true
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

const employee = mongoose.model('employee', employeeschema);
export default employee;