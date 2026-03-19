const  express=require('express');
const authmiddleware=require('../middleware/auth.middleware');
const router=express.Router();
const authcontroller=require('../controller/auth.controller');

/*

*/
router.post('/register' ,authcontroller.registerUserController );
router.post('/login',authcontroller.loginUserController);
router.get('/logout',authcontroller.logoutcontroller);
/*
@route GET /api/auth/get-me
*/
router.get('/get-me',authmiddleware.authUser,authcontroller.getme);

module.exports=router;