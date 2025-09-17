const { permissions } = require("../data/data");
const Role = require("../models/roleModels");
const handleError = require("../utils/errorHandlers");

const getRoles= async(req,res)=>{
    try {
            const roles = await Role.find();
    res.json(roles);
    } catch (error) {
         handleError(error, res);
    }
}

const saveRoles= async(req,res)=>{
    try {
        const role = new Role(req.body);
        const roleExists= await Role.findOne({roleName: req.body.roleName});
        if(roleExists){
            return res.status(400).json({message: 'Role already exists'});
        }
        const savedRole = await role.save();
        res.status(201).json(savedRole);
    } catch (error) {
     handleError(error, res);
    }
}

const updateRole = async(req,res)=>{
    try{
        const {id} = req.params;
        const roleExists= await Role.findOne({_id: req.params.id});
        if(!roleExists){
            return res.status(400).json({message: 'Role not found'});
        }
        const updatedRole = await Role.findByIdAndUpdate(id, req.body, {new: true});
        res.status(201).json(updatedRole);
    }catch (error) {
     handleError(error, res);
    }
}
const deleteRole = async(req,res)=>{
    try{
        const {id} = req.params;
        const roleExists= await Role.findOne({_id: req.params.id});
        if(!roleExists){
            return res.status(400).json({message: 'Role not found'});
        }
        const deletedRole = await Role.findByIdAndDelete(id);
        res.status(201).json(deletedRole);
    }catch (error) {
     handleError(error, res);
    }
}
const getPermissions= async(req,res)=>{
     try {
    res.json(permissions);
    } catch (error) {
         handleError(error, res);
    }
}

module.exports={getRoles,getPermissions, saveRoles, updateRole, deleteRole};