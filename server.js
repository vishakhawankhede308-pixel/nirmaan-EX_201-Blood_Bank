const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const bodyParser = require("body-parser")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

/* ---------------- DATABASE ---------------- */

mongoose.connect("mongodb://127.0.0.1:27017/bloodbank")

.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


/* ---------------- LEVEL FUNCTION ---------------- */

function getLevel(points){

if(points < 100) return "Beginner"
if(points < 300) return "Supporter"
if(points < 600) return "Hero"
return "Legend"

}
const request = mongoose.model("Request",requestSchema)
/* ---------------- SCHEMAS ---------------- */

const donorSchema = new mongoose.Schema({
name:String,
blood:String,
phone:String,
city:String,
points:{type:Number,default:50},
level:{type:String,default:"Beginner"}
})

const requestSchema = new mongoose.Schema({
name:String,
blood:String,
phone:String,
hospital:String
})

const Donor = mongoose.model("Donor",donorSchema)
const Request = mongoose.model("Request",requestSchema)

/* ---------------- ROUTES ---------------- */

/* ADD DONOR */

app.post("/add-donor", async(req,res)=>{

const donor=new Donor(req.body)

await donor.save()

res.send("Donor Registered")

})

/* BLOOD REQUEST */

app.post("/request-blood", async(req,res)=>{

const request=new Request(req.body)

await request.save()

res.send("Request Submitted")

})

/* GET DONORS */

app.get("/donors", async(req,res)=>{

const donors=await Donor.find()

res.json(donors)

})

/* SEARCH DONOR */

app.get("/search/:blood", async(req,res)=>{

const donors=await Donor.find({blood:req.params.blood})

res.json(donors)

})

/* LEADERBOARD */

app.get("/leaderboard", async(req,res)=>{

const donors=await Donor.find().sort({points:-1})

res.json(donors)

})

/* DELETE DONOR */

app.delete("/donor/:id", async(req,res)=>{

await Donor.findByIdAndDelete(req.params.id)

res.send("Deleted")

})

/* ADD DONATION POINTS */

app.put("/donate/:id", async(req,res)=>{

let donor = await Donor.findById(req.params.id)

donor.points += 100   // add points

donor.level = getLevel(donor.points)

await donor.save()

res.send("Donation Added")

})


/* UPDATE DONOR */

app.put("/donor/:id", async(req,res)=>{

await Donor.findByIdAndUpdate(req.params.id,req.body)

res.send("Updated")

})

/* DASHBOARD */

app.get("/stats", async(req,res)=>{

const donors=await Donor.countDocuments()

const requests=await Request.countDocuments()

res.json({donors,requests})

})

/* SERVER */

app.listen(3000,()=>{

console.log("Server running on port 3000")

})



async function donate(id){

await fetch("http://localhost:3000/donate/"+id,{
method:"PUT"
})

alert("Donation Added +100 Points")

location.reload()

}