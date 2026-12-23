
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Col,
    Container,
    Input,
    Label,
    Row,
    Spinner
} from "reactstrap"

import TaskForm from "./TaskForm.jsx"

import {
    getTasksThunk,
    updateTaskThunk,
    deleteTaskThunk,
    resetTaskStatus
} from "../../features/taskSlice.jsx"

// Timer task slice
import { updateCurrentTime } from "../../features/taskTimer.jsx"

function MyTasks() {
    const dispatch = useDispatch()

    const [selectedTask, setSelectedTask] = useState(null)

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const {
        tasks,
        message,
        isLoading,
        isSaving,
        isError
    } = useSelector((state) => state.task)

    // Get current time from Redux
    const currentTime = useSelector(
        (state) => state.taskTimer.currentTime
    )

    // Load tasks
    useEffect(() => {
        dispatch(resetTaskStatus())
        dispatch(getTasksThunk(currentUser.userId))
    }, [dispatch, currentUser.userId])

    // Update timer every minute
    useEffect(() => {
        const interval = setInterval(() => {
            dispatch(updateCurrentTime())
        }, 60000)

        return () => clearInterval(interval)
    }, [dispatch])

    // Calculate remaining time
    const getTimeRemaining = (dueDate) => {
        if (!dueDate) {
            return "No due date"
        }

        const due = new Date(dueDate).getTime()

        if (isNaN(due)) {
            return "Invalid date"
        }

        const difference = due - currentTime

        if (difference <= 0) {
            return "Overdue"
        }

        const totalMinutes = Math.floor(
            difference / 60000
        )

        const days = Math.floor(totalMinutes / 1440)

        const hours = Math.floor(
            (totalMinutes % 1440) / 60
        )

        const minutes = totalMinutes % 60

        if (days > 0) {
            return `${days} days ${hours} hours ${minutes} min`
        }

        if (hours > 0) {
            return `${hours} hours ${minutes} min`
        }

        return `${minutes} minutes left`
    }

    // Timer button color
    const getTimerColor = (dueDate) => {
        if (!dueDate) {
            return "secondary"
        }

        const due = new Date(dueDate).getTime()

        if (isNaN(due)) {
            return "secondary"
        }

        if (due <= currentTime) {
            return "danger"
        }

        const remaining = due - currentTime

        if (remaining <= 24 * 60 * 60 * 1000) {
            return "warning"
        }

        return "info"
    }

    const pendingTasks = tasks.filter((task) => {
        return task.done === false
    })

    const editTask = (task) => {
        setSelectedTask(task)
        dispatch(resetTaskStatus())
    }

    const cancelEdit = () => {
        setSelectedTask(null)
    }

    const handleComplete = async (task) => {
        const result = await dispatch(
            updateTaskThunk({
                userId: currentUser.userId,
                taskId: task._id,
                title: task.title,
                category: task.category,
                notes: task.notes || "",
                dueDate: task.dueDate || null,
                done: true
            })
        )

        if (updateTaskThunk.fulfilled.match(result)) {
            if (
                selectedTask &&
                selectedTask._id === task._id
            ) {
                setSelectedTask(null)
            }

            dispatch(getTasksThunk(currentUser.userId))
        }
    }

    const handleDelete = async (task) => {
        const answer = window.confirm("Delete this task?")

        if (!answer) {
            return
        }

        const result = await dispatch(
            deleteTaskThunk({
                userId: currentUser.userId,
                taskId: task._id
            })
        )

        if (deleteTaskThunk.fulfilled.match(result)) {
            if (
                selectedTask &&
                selectedTask._id === task._id
            ) {
                setSelectedTask(null)
            }

            dispatch(getTasksThunk(currentUser.userId))
        }
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>My Tasks</h1>

                <Button
                    tag={Link}
                    to="/welcome"
                    color="light"
                >
                    Back to Welcome
                </Button>
            </div>

            {message && (
                <Alert color={isError ? "danger" : "success"}>
                    {message}
                </Alert>
            )}

            <Row className="g-4">
                <Col lg="4">
                    <TaskForm
                        selectedTask={selectedTask}
                        cancelEdit={cancelEdit}
                    />
                </Col>

                <Col lg="8">
                    <div className="task-panel">
                        <h3>
                            Pending Tasks ({pendingTasks.length})
                        </h3>

                        {isLoading ? (
                            <div className="text-center p-3">
                                <Spinner />
                                <p>Loading tasks...</p>
                            </div>
                        ) : (
                            <>
                                {pendingTasks.length === 0 && !isError && (
                                    <p>
                                        No pending tasks. Your completed
                                        tasks are in History.
                                    </p>
                                )}

                                {pendingTasks.map((task) => (
                                    <div
                                        className="task-item"
                                        key={task._id}
                                    >
                                        {/* Task title and timer */}
                                        <div className="task-title-row">
                                            <h4>{task.title}</h4>

                                            <Button
                                                color={getTimerColor(task.dueDate)}
                                                size="sm"
                                                className="task-timer"
                                                disabled
                                            >
                                                <i className="bi bi-clock"></i>{" "}
                                                {getTimeRemaining(task.dueDate)}
                                            </Button>
                                        </div>

                                        <span className="task-category">
                                            {task.category}
                                        </span>

                                        <p>{task.notes}</p>

                                        <p>
                                            Due Date: {task.dueDate
                                                ? task.dueDate.slice(0, 10)
                                                : "Not set"}
                                        </p>

                                        <div className="task-complete">
                                            <Input
                                                id={"complete-" + task._id}
                                                type="checkbox"
                                                checked={task.done}
                                                disabled={isSaving}
                                                onChange={() =>
                                                    handleComplete(task)}
                                            />

                                            <Label
                                                for={"complete-" + task._id}
                                            >
                                                Mark as completed
                                            </Label>
                                        </div>

                                        <div className="task-buttons">
                                            <Button
                                                color="secondary"
                                                size="sm"
                                                disabled={isSaving}
                                                onClick={() =>
                                                    editTask(task)}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                color="danger"
                                                size="sm"
                                                disabled={isSaving}
                                                onClick={() =>
                                                    handleDelete(task)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </Col>
            </Row>
        </Container>
    )
}

export default MyTasks
