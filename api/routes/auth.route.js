import express from 'express'
import {signup, signin, google, checkSession} from '../controllers/auth.controller.js'
const router = express.Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.post('/google', google);
router.get('/check', checkSession);

export default router;