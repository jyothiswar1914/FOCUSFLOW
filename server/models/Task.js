const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    completed: {
        type: Boolean,
        default: false
    },

    priority: {
        type: String,
        default: "Medium"
    },

    category: {
        type: String,
        default: "Personal"
    },

    dueDate: {
        type: Date
    },

    startTime: {
        type: String
    },

    endTime: {
        type: String
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, {
    timestamps: true
})

module.exports = mongoose.model("Task", taskSchema)