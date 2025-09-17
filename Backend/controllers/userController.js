const User = require('../models/userModels');
const handleError = require('../utils/errorHandlers');

const getUser = async (req, res) => {
    try {
     const users = await User.find();
    res.status(200).json(users);   
    } catch (error) {
        handleError(error, res);
    }
}

const saveUser= async(req, res)=>{
    try {
         const userData = {
      ...req.body,
      profile_image: req.file ? req.file.filename : "",
    };
         const user = new User(userData);
    const userExists = await User.findOne({email: req.body.email});
    if(userExists){
        return res.status(400).json({message: 'User already exists'});
    }
    const savedUser = await user.save();
    res.status(201).json(savedUser);
    } catch (error) {
        handleError(error, res);
    }
   }

   const updateUser= async(req, res)=>{
    
    try {
         const {id} = req.params;
    const userExists = await User.findOne({_id: req.params.id});
    if(!userExists){
        return res.status(400).json({message: 'User not found'});
    }
     const userData = {
      ...req.body,
      profile_image: req.file ? req.file.filename : "",
    };
    const updatedUser = await User.findByIdAndUpdate(id, userData, {new: true});
    res.status(201).json(updatedUser);
    } catch (error) {
        handleError(error, res);
    }
   }

   const deleteUser = async (req, res) => {
    try {
         const {id} = req.params;
    const userExists = await User.findOne({_id: req.params.id});
    if(!userExists){
        return res.status(400).json({message: 'User not found'});
    }
     const deletedUser = await User.findByIdAndDelete(id);
    res.status(201).json(deletedUser);
    } catch (error) {
        handleError(error, res);
    }
}
module.exports = { getUser, saveUser, updateUser, deleteUser };