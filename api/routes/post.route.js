import express from 'express';
import { verifyToken } from '../utils/verifyUser.js';
import { create, getposts, deletepost, updatepost, likePost, getpostscount } from '../controllers/post.controller.js';

const route = express.Router();

route.post('/create', verifyToken, create);
route.put('/updatepost/:postId/:userId', verifyToken, updatepost);
route.get('/getposts', getposts);
route.get('/getpostscount', getpostscount);
route.put('/likePost/:postId', verifyToken, likePost);
route.delete('/deletepost/:postId/:userId', verifyToken, deletepost);

export default route