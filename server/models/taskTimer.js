
import mongoose from "mongoose"

const taskTimerSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        taskId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task",
            required: true,
            unique: true
        },

        startTime: {
            type: Date,
            default: Date.now
        },

        dueDate: {
            type: Date,
            required: true
        },

        isActive: {
            type: Boolean,
            default: true
        },

        isCompleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

const taskTimerModel = mongoose.model(
    "TaskTimer",
    taskTimerSchema
)

export default taskTimerModel
