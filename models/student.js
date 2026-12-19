//import
//schema creation
//export

import mongoose from "mongoose";

const studentschema=new mongoose.Schema({sname:{type: String},
    sphone:{type: Number},
    semail:{type:String},
    spassword:{type:String}})

    export default mongoose.model('student',studentschema)

