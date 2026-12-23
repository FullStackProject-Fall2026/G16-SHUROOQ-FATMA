import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Container,
    Spinner
} from "reactstrap"

import {
    getTasksThunk,
    updateTaskThunk,
    resetTaskStatus
} from "../../features/taskSlice.jsx"

function History() {
    const dispatch = useDispatch()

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

    useEffect(() => {
        dispatch(resetTaskStatus())
        dispatch(getTasksThunk(currentUser.userId))
    }, [dispatch, currentUser.userId])

    const completedTasks = tasks
        .filter((task) => {
            return task.done === true
        })
        .sort((first, second) => {
            return new Date(second.completedAt || 0) -
                new Date(first.completedAt || 0)
        })

    const handleRestore = async (task) => {
        const result = await dispatch(
            updateTaskThunk({
                userId: currentUser.userId,
                taskId: task._id,
                title: task.title,
                category: task.category,
                notes: task.notes || "",
                dueDate: task.dueDate || null,
                done: false
            })
        )

        if (updateTaskThunk.fulfilled.match(result)) {
            dispatch(getTasksThunk(currentUser.userId))
        }
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Task History</h1>

                <Button
                    tag={Link}
                    to="/tasks"
                    color="light"
                >
                    Back to My Tasks
                </Button>
            </div>

            {message && (
                <Alert color={isError ? "danger" : "success"}>
                    {message}
                </Alert>
            )}

            <div className="task-panel">
                <h3>
                    Completed Tasks ({completedTasks.length})
                </h3>

                {isLoading ? (
                    <div className="text-center p-3">
                        <Spinner />
                        <p>Loading history...</p>
                    </div>
                ) : (
                    <>
                        {completedTasks.length === 0 && !isError && (
                            <p>No completed tasks yet.</p>
                        )}

                        {completedTasks.map((task) => (
                            <div
                                className="task-item"
                                key={task._id}
                            >
                                <h4>{task.title}</h4>

                                <span className="task-category">
                                    {task.category}
                                </span>

                                <p>{task.notes}</p>

                                <p>
                                    Due Date: {task.dueDate
                                        ? task.dueDate.slice(0, 10)
                                        : "Not set"}
                                </p>

                                <p>
                                    Completed On: {task.completedAt
                                        ? new Date(task.completedAt)
                                            .toLocaleString()
                                        : "Not recorded"}
                                </p>

                                <p className="text-success">
                                    ✓ Completed
                                </p>

                                <Button
                                    color="secondary"
                                    size="sm"
                                    disabled={isSaving}
                                    onClick={() => handleRestore(task)}
                                >
                                    Mark as pending
                                </Button>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </Container>
    )
}

export default History