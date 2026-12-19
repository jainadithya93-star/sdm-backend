import mongoose from "mongoose";

const productschema=new mongoose.Schema({pname:{type: String},
    pprice:{type:Number},
    pimage:{type:String}})

    export default mongoose.model('product',productschema)