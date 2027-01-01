import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { connectDB } from './config/db.js';
import { authRouter } from './routes/auth.route.js';
import { projectRouter } from './routes/project.route.js';
import { eventRouter } from './routes/event.route.js';


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: process.env.CLIENT_URI || 'http://localhost:5173',
    credentials: true
}));
app.use(cookieParser());

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'active', message: 'Server is running' });
});

app.use('/api/auth', authRouter);
app.use('/api/projects', projectRouter);
app.use('/api/events', eventRouter);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
        message: err.message || 'Internal server error'
    });
});

const PORT = process.env.PORT || 8000;

const run = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch (error) {
        console.error(error.message);
    }
};

run();