import mongoose from 'mongoose';
import { genApiKey } from '../lib/apiKey.js';
import Project from '../models/project.model.js';

export async function createProject (req, res) {
    try{
        let { name } = req.body;
        if (!name || !name.trim()){
            return res.status(400).json({message: 'Please provide a valid project name.'});
        }

        name = name.trim();
        const { rawKey, apiKeyHash, apiKeyPrefix } = genApiKey();
        const project = new Project({
            name,
            owner: req.user._id,
            apiKeyHash,
            apiKeyPrefix
        });
        
        await project.save();

        res.status(201).json({
            message: 'Project created successfully.',
            project: {
                id: project._id,
                name,
                apiKeyPrefix,
                active: project.active,
                createdAt: project.createdAt,
                updatedAt: project.updatedAt
            },
            apiKey: rawKey
        });
    } catch (error) {
        console.error(`Error in Create Project: ${error.message}`);
        res.status(500).json({message: error.message || 'Internal server error'});
    }
}

export async function regenerateApiKey (req, res) {
    try{
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message: 'Invalid Project Id'});
        }

        const project = await Project.findOne({_id: id, owner: req.user._id});
        if (!project) {
            return res.status(404).json({message: 'Project not found'});
        }

        const { rawKey, apiKeyHash, apiKeyPrefix } = genApiKey();
        project.apiKeyHash = apiKeyHash;
        project.apiKeyPrefix = apiKeyPrefix;
        await project.save();

        res.status(200).json({
            message: 'API key regenerated successfully',
            project: {
                id: project._id,
                name: project.name,
                apiKeyPrefix: project.apiKeyPrefix,
                active: project.active,
                createdAt: project.createdAt,
                updatedAt: project.updatedAt
            },
            apiKey: rawKey
        });
    } catch (error) {
        console.error(`Error in Regenerate API Key: ${error.message}`);
        res.status(500).json({message: error.message || 'Internal server error'});
    }
}

export async function getProjects (req, res) {
    try{
        const projects = await Project.find({owner: req.user._id}).select('-apiKeyHash').sort({createdAt: -1});
        res.status(200).json({ projects })
    } catch (error) {
        console.error(`Error in Get Projects: ${error.message}`);
        res.status(500).json({message: error.message || 'Internal server error'});
    }
}

export async function deleteProject (req, res) {
    try{
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({ message: 'Invalid Project Id' });
        }

        const project = await Project.findOneAndDelete({_id: id, owner: req.user._id});
        if (!project) {
            return res.status(404).json({message: 'Project not found'});
        }

        res.status(200).json({message: 'Project deleted successfully'});
    } catch (error) {
        console.error(`Error in Delete Project: ${error.message}`);
        res.status(500).json({message: error.message || 'Internal server error'});
    }
}

export async function updateProject (req, res) {
    try{
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({ message: 'Invalid Project Id' });
        }

        const project = await Project.findOne({_id: id, owner: req.user._id});
        if (!project) {
            return res.status(404).json({message: 'Project not found'});
        }

        if (typeof req.body.name === 'string' && req.body.name.trim()) project.name = req.body.name.trim()
        if (typeof req.body.active === 'boolean') project.active = req.body.active
        await project.save();

        res.status(200).json({
            message: 'Project updated successfully',
            project: {
                id: project._id,
                name: project.name,
                apiKeyPrefix: project.apiKeyPrefix,
                active: project.active,
                createdAt: project.createdAt,
                updatedAt: project.updatedAt
            }
        })
    } catch (error) {
        console.error(`Error in Update Project: ${error.message}`);
        res.status(500).json({message: error.message || 'Internal server error'});
    }
}