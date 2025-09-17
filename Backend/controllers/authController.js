const  jwt  = require("jsonwebtoken");
const User = require("../models/userModels");
const bcypt = require("bcrypt");

const createToken = (user) => {
    return jwt.sign({id: user._id, email: user.email}, process.env.JWT_SECRET, {expiresIn: '1d'});
}
const loginUser = async(req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message: 'User not found'});
    }
    const isMatch = await bcypt.compare(password, user.password);
    if(!isMatch){
        return res.status(400).json({message: 'Invalid credentials'});
    }
    const token = createToken(user);
    res.status(200).json({token, user});
}

module.exports = { loginUser };