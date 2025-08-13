let express=require("express")
let dotenv=require("dotenv")
let app=express()
dotenv.config()
const port=process.env.port || 2727
// app.get("/apple",(req,res)=>{
//     res.send("apple is red in color")
// })

// created a server
app.listen(port,()=>{
    console.log(`server started at localhost::${port}`)
})