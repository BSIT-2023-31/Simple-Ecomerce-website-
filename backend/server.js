import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'

import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js'

const app = express();
dotenv.config();

// ✅ Add this middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(cors());

app.use('/api',productRoutes);

app.listen(5000, function(){
    connectDB();
    console.log('server is running on Port: http://localhost:5000');
});