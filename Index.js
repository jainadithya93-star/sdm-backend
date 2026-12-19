import express from "express"
import {connection} from "./Db.js"
import router from "./routes/productroute..js"
import cors from"cors"
//creating express instance
const app=express()

app.use(express.json())
connection()
app.use(cors())

app.use("/api",router)
app.listen(5000,()=>{
    console.log("My express application running on 5000")
})
