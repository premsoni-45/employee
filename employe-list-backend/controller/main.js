import User from '../model/user.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


        const createtoken = (user)=>{
            if(!process.env.JWT_SECRET){
                throw new error("JWT_SECRET is not defined in the environment variables");
            }
            return jwt.sign(
                {id:user._id, email:user.email}, process.env.JWT_SECRET, {expiresIn:"1h"}
            )
         }

const createuser = async (req, res) =>{
        try{
            const { 
            name,
            email,
            password,
            number,
            age,
            position,
            department,
            salary,
            address } = req.body;
             if(!name || !email || !password || !number || !age || !position || !department || !salary || !address){
                return res.status(400).json({message: "Please fill all the fields"});
            }

            const existingUser = await User.findOne({ email, number });

            if(existingUser){
                return res.status(400).json({message:"user have already created"})
            }
             const hash = await bcrypt.hash(password,12);
            const user = await User.create({
                name,
                email,
                password: hash,
                number,
                age,
                position,
                department,
                salary,
                address
            });
            const token = createtoken(user);
        const userData = user.toObject();
        delete userData.password;

            res.status(201).json({message:"user created successfully", user:userData, token});  
        }
        catch(error){
            res.status(500).json({message:"Internal server error", error: error.message});
        };

}    

        const finduser = async (req,res)=>{
            try{
                const users = await User.find();
                res.status(200).json({message:"users found successfully", users});
            }
            catch(error){
                res.status(500).json({message:"Internal server error", error: error.message});
            }
        }

        const deleteuser = async (req, res)=>{
            try{
               const user = await User.findOneAndDelete({email:req.params.email});
               if(!user){
                return res.status(404).json({message:"user not found"});
               }
               res.status(200).json({message:"user deleted successfully",user});

            }
            catch(error){
                res.status(500).json({message:"Internal server error", error: error.message});
            }
        }

        const updateuser = async (req,res)=>{
            try{
                const updateData = { ...req.body};
                const user = await User.findOneAndUpdate({email:req.params.email}, updateData, {new:true});
                if(!user){
                    return res.status(404).json({message:"user not found"});
                }
                res.status(200).json({message:"user updated successfully", user});
            }
            catch(error){
                res.status(500).json({message:"Internal server error", error: error.message});

            }
        }

        const loginuser = async (req,res)=>{
         try{
            const {email,password}= req.body;
            if(!email || !password){
                return res.status(400).json({message:"please fill all the feilds"});
            }
            const user = await User.findOne(email);
            if(!user){
                return res.status(404).json({message:"user not found"});
            }
            const ismatch = await bcrypt.compare(password, user.password);
            if(!ismatch){
                return res.status(400).json({message:"password is incorrect"});
            }
            return res.status(200).json({message:"login successful", user});
         }     
         catch(error){
              res.status(500).json({message:"internal server error", error: error.message});
         }
        }
       
         

     export {createuser, finduser, deleteuser, updateuser , loginuser};