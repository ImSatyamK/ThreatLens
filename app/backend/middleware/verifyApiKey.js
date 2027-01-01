import { hashApiKey } from '../lib/apiKey.js';
import Project from '../models/project.model.js';

export async function verifyApiKey(req, res, next) {
    try {
        const apiKey = req.headers['x-api-key'];
        if (!apiKey || typeof apiKey !== 'string') return res.status(401).json({ message: 'Unauthorized: No API key provided' });

        const apiKeyHash = hashApiKey(apiKey.trim());

        const project = await Project.findOne({ apiKeyHash }).select('-apiKeyHash');
        if (!project) return res.status(401).json({ message: 'Unauthorized: Invalid API key' });
        if (!project.active) return res.status(403).json({ message: 'Unauthorized: Project is not active' });

        req.project = project;
        next();
    } catch (error) {
        console.error(`Error in verifyApiKey: ${error.message}`);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}