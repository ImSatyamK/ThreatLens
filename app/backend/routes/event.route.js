import rateLimit from 'express-rate-limit';
import express from 'express';
import { ingestEvent, getEvents } from '../controllers/event.controller.js';
import { verifyApiKey } from '../middleware/verifyApiKey.js';
import { protectRoute } from '../middleware/protectRoute.js';

export const eventRouter = express.Router();

const ingestLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 200, // limit each IP to 200 requests per windowMs (60 seconds)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        message: 'Too many requests from this IP, please try again after a minute',
    },
});

eventRouter.post('/', ingestLimiter, verifyApiKey, ingestEvent);
eventRouter.get('/', protectRoute, getEvents);