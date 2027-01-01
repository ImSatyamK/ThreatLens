import mongoose from 'mongoose';
import Event from '../models/event.model.js';
import Project from '../models/project.model.js';

export async function ingestEvent(req, res) {
    try {
        const { time, ip, username, route, status } = req.body;
        if (!ip || !route || typeof status !== 'number') return res.status(400).json({ message: 'Bad Request: Missing required fields' });

        const event = await Event.create({
            projectId: req.project._id,
            time: time ? new Date(time) : new Date(),
            ip: String(ip).trim(),
            username: username ? String(username).trim() : 'unknown',
            route: String(route).trim(),
            status,
        });

        return res.status(201).json({ message: 'Event ingested successfully', eventId: event._id });
    } catch (error) {
        console.error(`Error in ingestEvent: ${error.message}`);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export async function getEvents(req, res) {
    try {
        const { projectId } = req.query;
        const limit = Math.min(Number(req.query.limit) || 50, 100);

        let projectIds = [];
        if (projectId){
            if (!mongoose.Types.ObjectId.isValid(projectId)) return res.status(400).json({ message: 'Bad Request: Invalid projectId' });

            const project = await Project.findOne({ _id: projectId, owner: req.user._id }).select('_id');
            if (!project) return res.status(404).json({ message: 'Project not found' });
            projectIds.push(projectId);
        } else {
            const project = await Project.find({ owner: req.user._id }).select('_id');
            projectIds = project.map(p => p._id);
        }

        const events = await Event.find({ projectId: { $in: projectIds } })
            .sort({ time: -1 })
            .limit(limit)
            .populate('projectId', 'name');

        return res.status(200).json({ events });
    } catch (error) {
        console.error(`Error in getEvents: ${error.message}`);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}