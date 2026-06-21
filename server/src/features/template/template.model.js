import mongoose from 'mongoose';
const templateSchema=new mongoose.Schema({slug:{type:String,unique:true,required:true},name:{type:String,required:true},description:String,previewUrl:String,isActive:{type:Boolean,default:true},order:{type:Number,default:0}},{timestamps:true});
export const Template=mongoose.model('Template',templateSchema);
