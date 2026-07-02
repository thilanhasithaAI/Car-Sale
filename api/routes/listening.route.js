import express from 'express'
import { createListening } from '../controllers/listening.controller.js';

const router = express.Router();


router.post('/create',createListening);

export default router;