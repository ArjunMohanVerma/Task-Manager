import bcrypt from 'bcrypt'
import jwt  from 'jsonwebtoken'
import userModel from'../models/userModel.js'
const SECRET = process.env.SECRET || "hello_world"

//signup controller
const signup = async(req,res)=>{
    try{
        const {name, email ,password} = req.body;
        const user = await userModel.findOne({email});
        if (user){
            return res.status(400).json(
                {
                    message: "user already exists! please try with another user",
                    success: "false"
                }
            )
        } 
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await new userModel({name, email, password:hashedPassword});

        await newUser.save();

        res.status(200).json({
            message:"signup successfull!!",
            success:"true"
        })

    }catch(err){
        console.log(err.message)
        res.status(500).json({
            message: " INTERNAL SERVER ERROR!!!",
            success: "false"
        })
    }

}

//login controller

const login = async (req, res)=>{
    try{
    const {email, password} = req.body;
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({
            message:"User Not exists, please first create one!",
            success: false
        })
       }

        const ispassequ = await bcrypt.compare(password, user.password);

        if (!ispassequ){
            res.status(400).json({
                message: "Email or Password is invalid!",
                success: false
            })
        }
         const jwtToken = jwt.sign({email:user.email,_id:user._id}, SECRET, {expiresIn:"2d"})

        return res.status(200).json({
            message:"Login successfull",
            success: true,
            name: user.name,
            token: jwtToken
        })
    



    } catch(err){
        console.log(err.message);
        return res.status(500).json({
            message: "internal server error",
            success: false
        })
    }


}


export default {signup,login}