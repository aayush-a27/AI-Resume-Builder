import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema({
  role: { type:String, trim:true }, company:{type:String,trim:true}, location:{type:String,trim:true},
  startDate:String, endDate:String, current:{type:Boolean,default:false}, description:{type:String,maxlength:2000},
},{_id:true});
const educationSchema = new mongoose.Schema({
  degree:{type:String,trim:true}, school:{type:String,trim:true}, location:{type:String,trim:true},
  startDate:String, endDate:String,
},{_id:true});
const projectSchema = new mongoose.Schema({
  name:String, description:{type:String,maxlength:1500}, url:String, technologies:[String],
},{_id:true});
const resumeSchema = new mongoose.Schema({
  owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  title:{type:String,default:'Untitled resume',trim:true,maxlength:120},
  personal:{
    firstName:String,lastName:String,role:String,email:String,phone:String,location:String,website:String,image:String,
  },
  summary:{type:String,maxlength:2000},
  experience:[experienceSchema],education:[educationSchema],projects:[projectSchema],skills:[String],
  template:{type:String,enum:['modern','classic','minimal'],default:'modern'},
  accent:{type:String,default:'#6757ed'},
},{timestamps:true,optimisticConcurrency:true});
resumeSchema.index({owner:1,updatedAt:-1});
export const Resume=mongoose.model('Resume',resumeSchema);
