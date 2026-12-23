import { createHash } from "node:crypto"

import authSessionModel from "../models/authSession.js"
import userModel from "../models/user.js"

export async function requireLogin(req, res, next) {
    try {
        const authorization =
            req.get("Authorization") || ""

        const match =
            /^Bearer ([a-f0-9]{64})$/.exec(authorization)

        if (!match) {
            return res.status(401).send(
                "Please log in again!"
            )
        }

        const tokenHash = createHash("sha256")
            .update(match[1])
            .digest("hex")

        const session = await authSessionModel.findOne({
            tokenHash,
            expiresAt: { $gt: new Date() }
        })

        if (!session) {
            return res.status(401).send(
                "Your session has expired. Log in again!"
            )
        }

        const user = await userModel
            .findById(session.userId)
            .select("fullName email role")

        if (!user) {
            return res.status(401).send(
                "Please log in again!"
            )
        }

        req.authUser = user
        req.authSession = session

        res.set("Cache-Control", "no-store")

        next()
    } catch (err) {
        console.log(err.message)

        res.status(500).send(
            "Could not check your session!"
        )
    }
}

export function requireAdmin(req, res, next) {
    if (req.authUser.role !== "admin") {
        return res.status(403).send(
            "Admin access only!"
        )
    }

    next()
}
