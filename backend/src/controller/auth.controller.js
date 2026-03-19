const usermodel=require('../model/user.model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const blacklistmodel=require('../model/blacklist.model');
async function registerUserController(req,res){

    const{username,email,password}=req.body;

    if(!username|| !password||  !email){
        return res.status(400).json({
            message:"Please provde username email and password"
        });
    }


    const isUserexist=await usermodel.findOne({
        $or:[{username}, {email}]
    });
//user already exist or not
    if(isUserexist){
        return res.status(400).json({
           message:"Account already exists with this email address or username"
        });
     }

    const hash=await bcrypt.hash(password,10);
    const user=await usermodel.create({
        username,
        email,
        password:hash
    });

    const token=jwt.sign({
        id:user._id,
        username:user.username,

    },
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
)

res.cookie('token', token);


res.status(201).json({
    message:'User registred successfully',
    user:{
        id:user._id,
        username:user.username,
        email:user.email
    }
})

}

async function loginUserController(req, res) {
    const { email, password } = req.body;

    // Step 1: Find the user
    const user = await usermodel.findOne({ email });

    // Step 2: Check if user exists
    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    // Step 3: Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password); // ✅ await required

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    // Step 4: Generate JWT token
    const token = jwt.sign(
        {
            id: user._id,
            username: user.username,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    // Step 5: Set cookie and send response
    res.cookie("token", token);
    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,  // ✅ use user.username
            email: user.email
        }
    });
}
//logout use controller

async function logoutcontroller(req,res){

const token=req.cookies.token;

if(token){
    await blacklistmodel.create({token});
}

res.clearCookie("token");

res.status(200).json({
    message:"User logout successfully"
});
}


async function getme(req,res){

    const  user=  await usermodel.findById( req.user.id);


    res.status(200).json({
        message:"user created successfully",
        user:{
            id:user._id,
            user:user.username,
            email:user.email
        }
    })


}


module.exports={

    registerUserController,
    loginUserController,
    logoutcontroller,
    getme
}
