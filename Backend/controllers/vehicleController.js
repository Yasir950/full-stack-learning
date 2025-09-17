const handleError = require("../utils/errorHandlers");
const Vehicle = require("../models/vehicleModal");
const { statuses } = require("../data/data");
const getStatusCounts = require("../utils/getCounts");

const getStatus= async(req, res)=>{
    try {
       const statusWithCounts= await getStatusCounts()
        res.status(200).json(statusWithCounts)
    } catch (error) {
        handleError(error, res);
    }
}
const changeStatus= async(req, res)=>{
    try {
        const {id} = req.params;
        const vehicleExists = await Vehicle.findOne({_id: req.params.id});
    if(!vehicleExists){
        return res.status(400).json({message: 'Vehicle not found'});}
        const updatedVehicle = await Vehicle.findByIdAndUpdate(id, {current_status:{
id:parseInt(req.body.status), name: statuses.find(s=>s.id==req.body.status).name
        }}, {new: true});
        res.status(201).json(updatedVehicle);
    } catch (error) {
        handleError(error, res);
    }
}
const getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.status(200).json(vehicles);
    } catch (error) {
        handleError(error, res);
    }
}

const saveVehicle = async (req, res) => {
try {
       const vehicleData ={
        ...req.body,
        current_status: {
            id:req.body.current_status,
            name:statuses.find(s=>s.id==req.body.status).name
        }
    }
    const vehicle = new Vehicle(vehicleData);
    const vehicleExists= await Vehicle.findOne({vin:req.body.vin});
    if(vehicleExists){
        return res.status(400).json({message:"Vehicle with this VIN already exists"});
    }
 
    const savedVehicle = await vehicle.save();
    res.status(201).json(savedVehicle);
} catch (error) {
    handleError(error, res);
}
}
const handleTracking = async(req, res)=>{
    try {
    const {vin} = req.params;
    const vehicleExists = await Vehicle.findOne({vin:vin});
    if(!vehicleExists){
      return  res.status(400).json({message:"Vehicle with this VIN doesnot exist"})
    }
    res.status(201).json(vehicleExists);
    } catch (error) {
        handleError(error, res);
    }

}
module.exports={
    getVehicles, saveVehicle, getStatus,changeStatus,handleTracking
}