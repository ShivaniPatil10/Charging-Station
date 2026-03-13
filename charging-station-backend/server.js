const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type","Authorization"]
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* ---------------- MongoDB Connection ---------------- */

mongoose.connect("mongodb://localhost:27017/charging")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


/* ---------------- Mongoose Schema ---------------- */

const stationSchema = new mongoose.Schema({

    stationName:{
        type:String,
        required:true
    },

    locationAddress:{
        type:String,
        required:true
    },

    pinCode:{
        type:String,
        required:true
    },

    connectorType:{
        type:String,   
        required:true
    },

    status:{
        type:String,
        enum:["Operational","Maintenance"],
        default:"Operational"
    },

    image:{
        type:String
    },

    locationLink:{
        type:String
    }

},{timestamps:true})

const Station = mongoose.model("Station", stationSchema)


/* ---------------- Multer Image Upload ---------------- */

const storage = multer.diskStorage({

    destination:function(req,file,cb){
        cb(null,"uploads/")
    },

    filename:function(req,file,cb){
        cb(null,Date.now()+"-"+file.originalname)
    }

})

const upload = multer({storage:storage})


/* ---------------- CRUD APIs ---------------- */


/* Create Station */
app.post("/api/stations", upload.single("image"), async(req,res)=>{

    try{

        const station = new Station({

            stationName:req.body.stationName,
            locationAddress:req.body.locationAddress,
            pinCode:req.body.pinCode,
            connectorType:req.body.connectorType,
            status:req.body.status,
            locationLink:req.body.locationLink,
            image:req.file ? req.file.filename : null

        })
        console.log(req.body)
        await station.save()

        res.status(201).json({
            message:"Station Created",
            station
        })

    }catch(err){
        console.log(err)
        res.status(500).json(err)

    }

})


/* Get All Stations */
app.get("/api/stations", async(req,res)=>{

    try{

        const stations = await Station.find()
        console.log(stations)
        res.send(stations);
    }catch(err){

        res.status(500).json(err)

    }

})


/* Get Single Station */
app.get("/api/stations/:id", async(req,res)=>{

    try{

        const station = await Station.findById(req.params.id)

        res.json(station)

    }catch(err){

        res.status(500).json(err)

    }

})


/* Update Station */
app.put("/api/stations/:id", upload.single("image"), async(req,res)=>{

    try{

        const updatedData = {

            stationName:req.body.stationName,
            locationAddress:req.body.locationAddress,
            pinCode:req.body.pinCode,
            connectorType:req.body.connectorType,
            status:req.body.status,
            locationLink:req.body.locationLink

        }

        if(req.file){
            updatedData.image = req.file.filename
        }

        const station = await Station.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new:true}
        )

        res.json({
            message:"Station Updated",
            station
        })

    }catch(err){

        res.status(500).json(err)

    }

})


/* Delete Station */
app.delete("/api/stations/:id", async(req,res)=>{

    try{

        await Station.findByIdAndDelete(req.params.id)

        res.json({
            message:"Station Deleted"
        })

    }catch(err){

        res.status(500).json(err)

    }

})


/* ---------------- Server ---------------- */

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`)

})