import mongoose from "mongoose"

const taskSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        title: { type: String, required: true, trim: true },
        category: { type: String, enum: ["Home", "College", "Personal"], required: true },
        notes: { type: String, default: "" },
        dueDate: { type: Date, default: null },
        done: { type: Boolean, default: false },
        completedAt: { type: Date, default: null }
    },
    {
        timestamps: true,
        versionKey: false
    }
)

const taskModel = mongoose.model("Task", taskSchema, "tasks")

export default taskModel