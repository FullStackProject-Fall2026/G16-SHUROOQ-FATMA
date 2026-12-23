import mongoose from "mongoose"

const templateSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        category: { type: String, enum: ["Home", "College", "Personal"], required: true },
        notes: { type: String, default: "" },
        estimatedMinutes: { type: Number, default: 25, min: 1 },
        active: { type: Boolean, default: true }
    },
    {
        timestamps: true,
        versionKey: false
    }
)

const templateModel = mongoose.model("Template", templateSchema, "templates")

export default templateModel