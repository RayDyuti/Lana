import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },

  languagePreference: { type: String, default: null },
  flashcardSeen :{type:Number, default:0},
  quizTaken :{type:Number, default:0},
  createdAt: { type: Date, default: Date.now },
  
});
const  User =  new mongoose.model("User", userSchema)
export default User;
