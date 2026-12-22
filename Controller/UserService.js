const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userModel = require("../Model/UserModel");

//Create a new user
const createUser = async(req, res) => {
  try{
    const {username, email, password, phone, gender} = req.body

    const emailExists = await userModel.findOne({email});
    if(emailExists){
      return res.status(400).json({message: "Email already exists"})
    }

    const phoneExists = await userModel.findOne({phone});
    if(phoneExists){
      return res.status(400).json({message: "Phone Number already exists"})
    }

    const userExists = await userModel.findOne({username});
    if(userExists){
      return res.status(400).json({message: "Username already taken"})
    }

    //Hash Password
    const hashedPassword = await bcrypt.hash(password, 3);

    //Create User
    const user = new userModel({username,
      email,
      password: hashedPassword,
      phone,
      gender
    });
    await user.save();
    return res.status(201).json({message: "User Created Succesfully", user})
  }
  catch (error) {
    return res.status(500).json({message: 'Error creating user: ' + error.message});
  }
};

//Login User
const loginUser = async(req, res) => {
  try{
    const{email, password} = req.body;

    const user = await userModel.findOne({email})
    if (!user){
      return res.status(400).json({message: "Invalid Email"})
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
      return res.status(400).json({message: "Invalid Password"})
    }

    return res.status(200).json({message: "Login Succesfull", user})
  }
  catch (error) {
    return res.status(500).json({message: 'Error Loggin In: ' + error.message});
  }
};

module.exports = {
  createUser,
  loginUser
}