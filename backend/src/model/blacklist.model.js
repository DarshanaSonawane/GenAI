const mongoose=require('mongoose');

const blacklistSchema=new mongoose.Schema({

   token:{
    type:String,
    required:[true,"token isrequired to beadded in blacklist"]
   }
},{
    timestamps:true
});



const balcklistmodel=mongoose.model('blacklisttokens',blacklistSchema );
module.exports=balcklistmodel;