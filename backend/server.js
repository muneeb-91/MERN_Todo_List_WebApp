import express from 'express';
import dotenv from 'dotenv';
import {connectDB} from './config/db.js'
import todoRoutes from './routes/todo.route.js'
import cors from 'cors'

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors())

const port = process.env.PORT || 5000;

app.use('/api/todos', todoRoutes);

app.listen(port, () => {
    connectDB();
    console.log(`server is running on: https://localhost:${port}`);
})