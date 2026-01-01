import { Request, Response } from 'express';
import Task from '../models/taskModel';

interface AuthRequest extends Request {
    user?: any;
}

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req: AuthRequest, res: Response) => {
    try {
        const keyword = typeof req.query.keyword === 'string'
            ? {
                title: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};

        const status = typeof req.query.status === 'string' && req.query.status !== '' ? { status: req.query.status } : {};

        const tasks = await Task.find({ ...keyword, ...status, user: req.user._id });
        res.json(tasks);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req: Request, res: Response): Promise<void> => {
    const { title, description, status, priority, dueDate } = req.body;

    // Additional validation check if needed, though Zod middleware usually handles it
    if (!title || !description) {
        res.status(400).json({ message: 'Title and description are required' });
        return;
    }

    try {
        const task = await Task.create({
            user: (req as any).user._id,
            title,
            description,
            status,
            priority: priority || 'Medium',
            dueDate: dueDate ? new Date(dueDate) : undefined,
        });

        res.status(201).json(task);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req: AuthRequest, res: Response) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (task.user.toString() !== req.user._id.toString()) {
                res.status(401).json({ message: 'Not authorized' });
                return;
            }

            task.title = req.body.title || task.title;
            task.description = req.body.description || task.description;
            task.status = req.body.status || task.status;
            task.priority = req.body.priority || task.priority;
            if (req.body.dueDate) {
                task.dueDate = new Date(req.body.dueDate);
            }

            const updatedTask = await task.save();
            res.json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req: AuthRequest, res: Response) => {
    try {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (task.user.toString() !== req.user._id.toString()) {
                res.status(401).json({ message: 'Not authorized' });
                return;
            }

            await task.deleteOne();
            res.json({ message: 'Task removed' });
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
