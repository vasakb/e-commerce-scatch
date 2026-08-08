const multer=require('multer');
const path=require("path");
const crypto=require('crypto');


//disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images/uploads')
  },
  filename: function (req, file, cb) {

    //myhanbag.jpeg----> <buffer-12 6d 3e..... > 

    crypto.randomBytes(12,function(err,name){
        const fn=name.toString("hex")+path.extname(file.originalname);

        // fn= fhkdhfsehfohdfldj + .jpeg = "fhkdhfsehfohdfldj.jpeg"
        
        cb(null,fn);
    })
  }
})

const upload = multer({ storage: storage })

//export the upload variable 
module.exports=upload;


