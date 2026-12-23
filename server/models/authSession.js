import mongoose from "mongoose"

const authSessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        tokenHash: {
            type: String,
            required: true,
            unique: true
        },

        expiresAt: {
            type: Date,
            required: true
        }
    },
    {
        versionKey: false
    }
)

authSessionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
)

const authSessionModel = mongoose.model(
    "AuthSession",
    authSessionSchema,
    "authSessions"
)

export default authSessionModel
