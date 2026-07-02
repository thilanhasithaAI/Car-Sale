import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
       
    },
    phonenumber:{
        type:String,
        required:true,
        unique:true
    },
    district:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    }
    ,
    avatar: {
        type: String,
        default: "https://res.cloudinary.com/dxjv0gq2f/image/upload/v1690911875/default-avatar_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1.png"
    },
},{timestamps: true});

const User = mongoose.model('User', userSchema);

export default User;