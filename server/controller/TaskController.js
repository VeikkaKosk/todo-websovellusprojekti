import { selectAllTasks, insertTask, deleteTask, updateTask } from '../models/Task.js'
import { ApiError } from '../helper/ApiError.js'

const getTasks = async (req, res, next) => {
    try {
        const result = await selectAllTasks()
        return res.status(200).json(result.rows || [])
    } catch (error) {
        return next(error)
    }
}

const postTask = async (req, res, next) => {
    const { task } = req.body

    try {
        if (!task || !task.description || task.description.trim().length === 0) {
            return next(new ApiError("Task description is required", 400))
        }

        const result = await insertTask(task.description)
        return res.status(201).json({
            id: result.rows[0].id, 
            description: result.rows[0].description,
            completed: result.rows[0].completed
        })
    } catch (error) {
        return next(error)
    }
}

const removeTask = async (req, res, next) => {
    const { id } = req.params

    try {
        if (!id || isNaN(id)) {
            return next(new ApiError("Valid task ID is required", 400))
        }

        const result = await deleteTask(parseInt(id))
        
        if (result.rowCount === 0) {
            return next(new ApiError("Task not found", 404))
        }

        return res.status(200).json({ message: "Task deleted successfully" })
    } catch (error) {
        return next(error)
    }
}

const patchTask = async (req, res, next) => {
    const { id } = req.params
    const { task } = req.body

    try {
        if (!id || isNaN(id)) {
            return next(new ApiError("Valid task ID is required", 400))
        }

        if (!task || (!task.description && task.completed === undefined)) {
            return next(new ApiError("No fields to update", 400))
        }

        const result = await updateTask(
            parseInt(id), 
            task.description, 
            task.completed
        )
        
        if (result.rowCount === 0) {
            return next(new ApiError("Task not found", 404))
        }

        return res.status(200).json(result.rows[0])
    } catch (error) {
        return next(error)
    }
}

export { getTasks, postTask, removeTask, patchTask }