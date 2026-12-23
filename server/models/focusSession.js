import mongoose from "mongoose"

const focusSessionSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        taskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
        durationMinutes: { type: Number, enum: [25, 45, 60], required: true },
        startedAt: { type: Date, default: Date.now },
        endedAt: { type: Date, default: null },
        completed: { type: Boolean, default: false }
    },
    {
        versionKey: false
    }
)

const focusSessionModel = mongoose.model(
    "FocusSession",
    focusSessionSchema,
    "focusSessions"
)

export default focusSessionModel