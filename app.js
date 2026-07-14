const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())


mongoose.connect("mongodb://sivani_r_anil:siva123@ac-0k7dbum-shard-00-00.ojotgu3.mongodb.net:27017,ac-0k7dbum-shard-00-01.ojotgu3.mongodb.net:27017,ac-0k7dbum-shard-00-02.ojotgu3.mongodb.net:27017/labdb?ssl=true&replicaSet=atlas-gxc29u-shard-0&authSource=admin&appName=Cluster0").then(
    ()=>
    {
        console.log("MongoDb connected")
    }
).catch(
    (error)=>
    {
        console.log("error")
    }
)

const Lab=mongoose.model("LabLogs" ,new mongoose.Schema(
{
    name: String,
    dept: String,
    sem: String,
    course: String,
    systemNumber: String,
    loginTime: String,
    logoutTime: String,
    date: String

}
))



app.post("/lab-entry", async (req,res)=>{
    await Lab.create(req.body)
    res.json({"status":"success"})
})

app.get("/view-logs", async (req,res)=>{
    const logs=await Lab.find()
    res.json(logs)
})


app.listen(3000, ()=>{
    console.log("Server started")
})