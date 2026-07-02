import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';
import listeningRouter from './routes/listening.route.js';
dotenv.config();

const app = express();

app.use(express.json());

// un = yasanjithbgth_db_user
// pwd = 0FKxCGOPF9zjbTXv

mongoose.connect(process.env.MONGO).then(() =>{
    console.log('Connected to MongoDB!!!');
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

app.listen(3000, () =>{
    console.log('Server is running on port 3000!!!');
})

app.use('/api/user',userRouter);
app.use('/api/auth',authRouter);
app.use('/api/listening',listeningRouter);

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal server Error'
    
    return res.status(statusCode).json({ 
        success: false,
        statusCode,
        message,    
    });
});