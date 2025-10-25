import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name :{type: String, require:true, unique:false},
    email :{type: String, unique:true, required:true},
    password :{type: String, required:true , unique:true},
    role :{type: String,dafault: "user" , enum :["owner","user"]},
    image :{type: String,dafault: ""},

},{timestamps:true})

const User = mongoose.model('User',userSchema)

export default User