import express from "express"
import cors from "cors"
import "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import { createHash, randomBytes } from "node:crypto"
import authSessionModel from "./models/authSession.js"
import { requireLogin, requireAdmin } from "./middleware/auth.js"

import userModel from "./models/user.js"
import taskModel from "./models/task.js"
import templateModel from "./models/template.js"
import focusSessionModel from "./models/focusSession.js"

const FocusFlowApp = new express()

FocusFlowApp.use(express.json())
const allowedOrigins = (
    process.env.CLIENT_URL ||
    "https://fullstack-final-project-client.onrender.com"
).split(",").map((origin) => origin.trim()).filter(Boolean)

FocusFlowApp.use(cors({
    origin: allowedOrigins,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}))

FocusFlowApp.get("/", (req, res) => {
    res.send("FocusFlow server is running")
})

// Register
FocusFlowApp.post("/addUser", async (req, res) => {
    try {
        const { fullName, email, password } = req.body || {}

        if (typeof fullName !== "string" ||
            fullName.trim() === "") {
            return res.send("Enter your full name!")
        }

        if (typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.send("Enter a valid email!")
        }

        if (typeof password !== "string" ||
            password.length < 8) {
            return res.send(
                "Use at least 8 password characters!"
            )
        }

        if (Buffer.byteLength(password) > 72) {
            return res.send("Password is too long!")
        }

        const userEmail = email.trim().toLowerCase()

        const myResult = await userModel.findOne({
            email: userEmail
        })

        if (myResult) {
            res.send("User already exists!")
        } else {
            const encryptedPassword = await bcrypt.hash(
                password,
                10
            )

            const newUser = {
                fullName: fullName.trim(),
                email: userEmail,
                password: encryptedPassword,
                role: "user"
            }

            await userModel.create(newUser)

            res.send("New User Added!")
        }
    } catch (err) {
        console.log(err.message)

        if (err.code === 11000) {
            return res.send("User already exists!")
        }

        res.send("Could not register the user!")
    }
})

// Login
FocusFlowApp.post("/userLogin", async (req, res) => {
    try {
        const { email, password } = req.body || {}

        if (typeof email !== "string" ||
            typeof password !== "string") {
            return res.send(
                "Enter your email and password!"
            )
        }

        const myResult = await userModel.findOne({
            email: email.trim().toLowerCase()
        })

        if (myResult) {
            const chkPassword = await bcrypt.compare(
                password,
                myResult.password
            )

            if (chkPassword) {
                const token = randomBytes(32).toString("hex")
                const tokenHash = createHash("sha256")
                    .update(token)
                    .digest("hex")

                await authSessionModel.create({
                    userId: myResult._id,
                    tokenHash,
                    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000)
                })

                res.set("Cache-Control", "no-store")
                res.send({
                    token,
                    message: "Login Success!",
                    userId: myResult._id,
                    fullName: myResult.fullName,
                    email: myResult.email,
                    role: myResult.role
                })
            } else {
                res.send("Login Failed!")
            }
        } else {
            res.send("Invalid User!")
        }
    } catch (err) {
        console.log(err.message)
        res.send("Could not log in!")
    }
})

// Every route below this point requires a valid server session.
FocusFlowApp.use(requireLogin)

// The path userId must belong to the authenticated account.
FocusFlowApp.param("userId", (req, res, next, userId) => {
    if (userId !== String(req.authUser._id)) {
        return res.status(403).send("You can only access your own account!")
    }

    next()
})

// Validate resource IDs before using them in database queries.
for (const parameter of ["taskId", "sessionId"]) {
    FocusFlowApp.param(parameter, (req, res, next, value) => {
        if (!mongoose.isObjectIdOrHexString(value)) {
            return res.status(400).send("Invalid record ID!")
        }

        next()
    })
}

FocusFlowApp.post("/userLogout", async (req, res) => {
    try {
        await authSessionModel.deleteOne({ _id: req.authSession._id })
        res.set("Cache-Control", "no-store")
        res.send("Logged out!")
    } catch (err) {
        console.log(err.message)
        res.status(500).send("Could not log out. Please try again!")
    }
})

// Update profile
FocusFlowApp.put("/updateUser/:userId", async (req, res) => {
    try {
        if (typeof req.body.fullName !== "string" ||
            req.body.fullName.trim() === "") {
            return res.send("Enter your full name!")
        }

        const myResult = await userModel.findByIdAndUpdate(
            req.authUser._id,
            {
                fullName: req.body.fullName.trim()
            },
            {
                runValidators: true
            }
        )

        if (myResult) {
            res.send("User Updated!")
        } else {
            res.send("User not found!")
        }
    } catch (err) {
        console.log(err.message)
        res.send("Could not update the user!")
    }
})

// Show regular users
FocusFlowApp.get("/allUsers", requireAdmin, async (req, res) => {
    try {
        const myResult = await userModel.find(
            {
                role: "user"
            },
            {
                fullName: 1,
                email: 1,
                role: 1
            }
        )

        res.send(myResult)
    } catch (err) {
        console.log(err.message)
        res.send("Could not load the users!")
    }
})

// Add task
FocusFlowApp.post("/addTask", async (req, res) => {
    try {
        if (
            typeof req.body.title !== "string" ||
            req.body.title.trim() === ""
        ) {
            return res.send("Enter a task title!")
        }

        const dueDate = req.body.dueDate

        if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
            if (
                typeof dueDate !== "string" ||
                !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)
            ) {
                return res.send("Enter a valid date!")
            }

            const parsedDate = new Date(dueDate)

            if (
                Number.isNaN(parsedDate.getTime()) ||
                parsedDate.toISOString().slice(0, 10) !== dueDate
            ) {
                return res.send("Enter a valid date!")
            }

            const dateParts = new Intl.DateTimeFormat("en-US", {
                timeZone: "Asia/Muscat",
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }).formatToParts(new Date())

            const getPart = (type) => {
                return dateParts.find(
                    (part) => part.type === type
                ).value
            }

            const today =
                `${getPart("year")}-${getPart("month")}-${getPart("day")}`

            if (dueDate < today) {
                return res.send("Choose today or a future date!")
            }
        }

        const newTask = {
            userId: req.authUser._id,
            title: req.body.title.trim(),
            category: req.body.category,
            notes: req.body.notes,
            dueDate: dueDate || null
        }

        await taskModel.create(newTask)

        res.send("Task Added!")
    } catch (err) {
        console.log(err.message)
        res.send("Check the task details!")
    }
})

// Show all tasks for one user
FocusFlowApp.get("/allTasks/:userId", async (req, res) => {
    try {
        const myResult = await taskModel.find({
            userId: req.authUser._id
        })

        res.send(myResult)
    } catch (err) {
        console.log(err.message)
        res.send("Could not load the tasks!")
    }
})

// Search user's tasks
FocusFlowApp.get("/searchTasks/:userId", async (req, res) => {
    try {
        const searchText = typeof req.query.search === "string"
            ? req.query.search.trim().toLowerCase()
            : ""

        const myResult = await taskModel.find({
            userId: req.authUser._id
        })

        const searchResults = myResult.filter((task) => {
            return task.title.toLowerCase().includes(searchText)
        })

        res.send(searchResults)
    } catch (err) {
        console.log(err.message)
        res.send("Could not search the tasks!")
    }
})

// Update task and completion date
FocusFlowApp.put(
    "/updateTask/:userId/:taskId",
    async (req, res) => {
        try {
            if (typeof req.body.title !== "string" ||
                req.body.title.trim() === "") {
                return res.send("Enter a task title!")
            }

            if (typeof req.body.done !== "boolean") {
                return res.send(
                    "Check the task completion value!"
                )
            }

            const task = await taskModel.findOne({
                _id: req.params.taskId,
                userId: req.authUser._id
            })

            if (!task) {
                return res.send("Task not found!")
            }

            let completedAt = task.completedAt || null

            if (req.body.done && !task.done) {
                completedAt = new Date()
            }

            if (!req.body.done) {
                completedAt = null
            }

            await taskModel.findOneAndUpdate(
                {
                    _id: req.params.taskId,
                    userId: req.authUser._id
                },
                {
                    title: req.body.title.trim(),
                    category: req.body.category,
                    notes: req.body.notes,
                    dueDate: req.body.dueDate || null,
                    done: req.body.done,
                    completedAt: completedAt
                },
                {
                    runValidators: true
                }
            )

            res.send("Task Updated!")
        } catch (err) {
            console.log(err.message)
            res.send("Check the task details!")
        }
    }
)

// Delete task
FocusFlowApp.delete(
    "/deleteTask/:userId/:taskId",
    async (req, res) => {
        try {
            const myResult = await taskModel.findOneAndDelete({
                _id: req.params.taskId,
                userId: req.authUser._id
            })

            if (myResult) {
                res.send("Task Deleted!")
            } else {
                res.send("Task not found!")
            }
        } catch (err) {
            console.log(err.message)
            res.send("Could not delete the task!")
        }
    }
)

// Show ready tasks
FocusFlowApp.get("/allTemplates", async (req, res) => {
    try {
        const myResult = await templateModel.find({
            active: true
        })

        res.send(myResult)
    } catch (err) {
        console.log(err.message)
        res.send("Could not load the ready-made tasks!")
    }
})

// Add ready task
FocusFlowApp.post("/addTemplate", requireAdmin, async (req, res) => {
    try {
        if (typeof req.body.title !== "string" ||
            req.body.title.trim() === "") {
            return res.send("Enter a task title!")
        }

        const newTemplate = {
            title: req.body.title.trim(),
            category: req.body.category,
            notes: req.body.notes
        }

        await templateModel.create(newTemplate)

        res.send("Ready Task Added!")
    } catch (err) {
        console.log(err.message)
        res.send("Check the ready-made task details!")
    }
})

// Update ready task
FocusFlowApp.put("/updateTemplate/:taskId", requireAdmin, async (req, res) => {
    try {
        if (typeof req.body.title !== "string" ||
            req.body.title.trim() === "") {
            return res.send("Enter a task title!")
        }

        const myResult = await templateModel.findOneAndUpdate(
            {
                _id: req.params.taskId,
                active: true
            },
            {
                title: req.body.title.trim(),
                category: req.body.category,
                notes: req.body.notes
            },
            {
                runValidators: true
            }
        )

        if (myResult) {
            res.send("Ready Task Updated!")
        } else {
            res.send("Ready task not found!")
        }
    } catch (err) {
        console.log(err.message)
        res.send("Check the ready-made task details!")
    }
})

// Hide ready task
FocusFlowApp.delete("/deleteTemplate/:taskId", requireAdmin, async (req, res) => {
    try {
        const myResult = await templateModel.findOneAndUpdate(
            {
                _id: req.params.taskId,
                active: true
            },
            {
                active: false
            },
            {
                runValidators: true
            }
        )

        if (myResult) {
            res.send("Ready Task Deleted!")
        } else {
            res.send("Ready task not found!")
        }
    } catch (err) {
        console.log(err.message)
        res.send("Could not delete the ready-made task!")
    }
})

// Start focus session
FocusFlowApp.post("/startSession", async (req, res) => {
    try {
        if (![25, 45, 60].includes(req.body.durationMinutes)) {
            return res.send("Choose a valid duration!")
        }

        const task = await taskModel.findOne({
            _id: req.body.taskId,
            userId: req.authUser._id
        })

        if (!task) {
            return res.send("Task not found!")
        }

        const newSession = {
            userId: req.authUser._id,
            taskId: req.body.taskId,
            durationMinutes: req.body.durationMinutes,
            startedAt: new Date()
        }

        const myResult = await focusSessionModel.create(
            newSession
        )

        res.send({
            message: "Session Started!",
            sessionId: myResult._id,
            startedAt: myResult.startedAt
        })
    } catch (err) {
        console.log(err.message)
        res.send("Could not start the session!")
    }
})

// End focus session
FocusFlowApp.put(
    "/endSession/:userId/:sessionId",
    async (req, res) => {
        try {
            const myResult = await focusSessionModel.findOne({
                _id: req.params.sessionId,
                userId: req.authUser._id
            })

            if (myResult) {
                if (!myResult.endedAt) {
                    myResult.endedAt = new Date()

                    const elapsedMinutes =
                        (myResult.endedAt -
                            myResult.startedAt) / 60000

                    myResult.completed =
                        elapsedMinutes >=
                        myResult.durationMinutes

                    await myResult.save()
                }

                res.send("Session Saved!")
            } else {
                res.send("Session not found!")
            }
        } catch (err) {
            console.log(err.message)
            res.send("Could not save the session!")
        }
    }
)

// Show focus sessions
FocusFlowApp.get("/allSessions/:userId", async (req, res) => {
    try {
        const myResult = await focusSessionModel.find({
            userId: req.authUser._id
        }).sort({
            startedAt: -1
        })

        res.send(myResult)
    } catch (err) {
        console.log(err.message)
        res.send("Could not load the sessions!")
    }
})

// Delete an ended focus session
FocusFlowApp.delete(
    "/deleteSession/:userId/:sessionId",
    async (req, res) => {
        try {
            const session = await focusSessionModel.findOne({
                _id: req.params.sessionId,
                userId: req.authUser._id
            })

            if (!session) {
                return res.send("Session not found!")
            }

            if (!session.endedAt) {
                return res.send(
                    "End the session before deleting it!"
                )
            }

            const myResult =
                await focusSessionModel.findOneAndDelete({
                    _id: req.params.sessionId,
                    userId: req.authUser._id,
                    endedAt: { $ne: null }
                })

            if (myResult) {
                res.send("Session Deleted!")
            } else {
                res.send("Session not found!")
            }
        } catch (err) {
            console.log(err.message)
            res.send("Could not delete the session!")
        }
    }
)

export default FocusFlowApp

// Connect to MongoDB and start server
try {
    await mongoose.connect(process.env.MONGODB_URI)

    console.log("Database connected!")

    FocusFlowApp.listen(process.env.PORT || 3000, () => {
        console.log(
            "Server running at port " +
            (process.env.PORT || 3000)
        )
    })
} catch (err) {
    console.log(err.message)
}

