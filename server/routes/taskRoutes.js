const express = require("express")
const router = express.Router()

const Task = require("../models/Task")
const authMiddleware = require("../middleware/authMiddleware")

// GET ALL TASKS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const tasks = await Task.find({
            user: req.user.id
        }).sort({
            createdAt: -1
        })

        res.status(200).json(tasks)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})

// ADD TASK
router.post("/", authMiddleware, async (req, res) => {

    try {

        const {
            title,
            priority,
            dueDate,
            category
        } = req.body

        if (!title) {

            return res.status(400).json({
                message: "Task title is required"
            })

        }

        const task = await Task.create({

            title,
            priority: priority || "Medium",
            dueDate,
            category: category || "Personal",

            completed: false,

            user: req.user.id

        })

        res.status(201).json(task)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})

// TOGGLE COMPLETE TASK
router.put("/:id", authMiddleware, async (req, res) => {

    try {

        const task = await Task.findById(req.params.id)

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            })

        }

        task.completed = !task.completed

        await task.save()

        res.status(200).json(task)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})

// UPDATE TASK
router.put("/edit/:id", authMiddleware, async (req, res) => {

    try {

        const {
            title,
            priority,
            dueDate,
            category
        } = req.body

        const updatedTask = await Task.findByIdAndUpdate(

            req.params.id,

            {
                title,
                priority,
                dueDate,
                category
            },

            {
                new: true
            }

        )

        if (!updatedTask) {

            return res.status(404).json({
                message: "Task not found"
            })

        }

        res.status(200).json(updatedTask)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})

// DELETE TASK
router.delete("/:id", authMiddleware, async (req, res) => {

    try {

        const task = await Task.findById(req.params.id)

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            })

        }

        await Task.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message: "Task deleted successfully"
        })

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})

module.exports = router