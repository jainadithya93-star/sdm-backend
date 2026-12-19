import mongoose from"mongoose"

const mongoURL="mongodb://localhost:27017/Student"

export const connection=async()=>{
try{
const mongocon=await mongoose.connect(mongoURL)
console.log("mongodb connected")
}catch(error){
console.log(error)
}
}

