import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    apiKeyHash: {
        type: String,
        required: true,
        unique: true
    },
    apiKeyPrefix: {
        type: String,
        required: true
    },
    active: {
        type: Boolean,
        default: true
    }
},{
    timestamps: true
});

const Project = mongoose.model('Project', projectSchema);

export default Project;