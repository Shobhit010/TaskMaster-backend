import mongoose, { Document } from 'mongoose';

export interface ITask extends Document {
    user: mongoose.Schema.Types.ObjectId;
    title: string;
    description: string;
    status: 'Pending' | 'Completed';
    priority: 'Low' | 'Medium' | 'High';
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const taskSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    dueDate: { type: Date },
}, { timestamps: true });

const Task = mongoose.model<ITask>('Task', taskSchema);
export default Task;
