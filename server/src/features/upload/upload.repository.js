import cloudinary from '../../config/cloudinary.js';
export const uploadRepository = {
  uploadBuffer:(buffer,folder='resumind/profiles')=>new Promise((resolve,reject)=>{
    const stream=cloudinary.uploader.upload_stream({folder,resource_type:'image',transformation:[{width:600,height:600,crop:'limit'},{quality:'auto',fetch_format:'auto'}]},(error,result)=>error?reject(error):resolve(result));
    stream.end(buffer);
  }),
  delete:(publicId)=>cloudinary.uploader.destroy(publicId),
};
