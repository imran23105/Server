import mongoose ,{Schema} from "mongoose";

const userSchema=new Schema({
    google_id :{type:String},
    phone:{type:String},
    name:{type:String},
    email:{type:String ,required:true,unique :true},
    user_photo:{type:String},
    createdAt:{type:String , default:Date.now},
    updatedAt:{type:String , default:Date.now},
});

const User =mongoose.model("User",userSchema);
export default User;