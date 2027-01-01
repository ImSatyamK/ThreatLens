import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    time: {
        type: Date,
        default: Date.now,
    },
    ip: {
        type: String,
        required: true,
        trim: true,
    },
    username: {
        type: String,
        default: 'unknown',
        trim: true,
    },
    route: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: Number,
        required: true,
    }},{
    timestamps: true,
});

eventSchema.index({ projectId: 1, ip: 1, status: 1, time: -1 });
eventSchema.index({ projectId: 1, time: -1 });

const Event = mongoose.model('Event', eventSchema);
export default Event;