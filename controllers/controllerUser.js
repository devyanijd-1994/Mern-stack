import User from "../models/modelUser.js"
import jwt from "jsonwebtoken"

export const signup = async(req, res) => {
    const {username, email, password } = req.body;

    if(!username || !email ||!password){
        return res.status(400).json({message: "Please fill all the fields"});
    }
    try {
        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({message: "Username is already exist"});
            const user = await User.create({username, email, password});
             res.status(201).json(user)
        }
        
    } catch (error) {
        res.status(500).json({errorMessage: error})
    }
}