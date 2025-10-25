import express from 'express'
import { getCars, getUserData, loginUser, registerUser } from '../controllers/userController.js';
import { protect } from "../middleWare/auth.js"
// Use { protect } if it's a named export, or without {} if it's a default export


const userRouter =express.Router();

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.get('/data',protect,getUserData)
userRouter.get('/cars',getCars)

export default userRouter