import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema=mongoose.Schema({
    name:{
        type:String,
        minLength:[3,"Minimum length is 3 for name"],
        maxLength:[20,"Minimum length is 3 for name"]
    },
    userName:{
        type:String,
         lowercase: true, 
        unique:[true,"Username already exists"],
        minLength:[3,"Minimum length is 3 for username"],
        maxLength:[20,"Minimum length is 3 for username"]
    },
    email:{
        type:String,
         unique:[true,"email already existe"],
         required:true,
         lowercase: true, 
         trim: true,      
         match: [
         /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          'Please enter a valid email address'
         ]
    },
    password:{
        type:String,
        minLength:[8,"Password atleast 8 characters"]
    },
    refreshToken:{
        type:String
    },
    googleId: {
    type: String,
    unique: true,
    sparse: true
     }

},{timestamps:true})


userSchema.pre("save",async function(){
    if(!this.isModified("password")) return
    const hashPassword= await bcrypt.hash(this.password,10)
    this.password =hashPassword
})
userSchema.methods.CheckPassword=async function(password){
   return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken=function(){
    return jwt.sign({
        _id:this._id,
        email:this.email,
        name:this.name
    },
    process.env.ACCESS_TOKEN_URI,
      {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRE,

    }

)
}

userSchema.methods.generateRefreshToken=function(){
   return jwt.sign({
        _id:this._id
    },
    process.env.REFRESH_TOKEN_URI,
    {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRE,

    }
   

  )
}


export const User =mongoose.model("User",userSchema)