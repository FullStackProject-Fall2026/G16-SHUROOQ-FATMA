import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Col,
    Container,
    Row,
    Spinner
} from "reactstrap"

import AdminTaskForm from "./AdminTaskForm.jsx"

import {
    getTemplatesThunk,
    deleteTemplateThunk,
    resetTemplateStatus
} from "../../features/templateSlice.jsx"

function AdminTasks() {
    const dispatch = useDispatch()

    const [selectedTask, setSelectedTask] = useState(null)

    const {
        templates,
        message,
        isLoading,
        isSaving,
        isError
    } = useSelector((state) => state.template)

    useEffect(() => {
        dispatch(resetTemplateStatus())
        dispatch(getTemplatesThunk())
    }, [dispatch])

    const editTask = (task) => {
        setSelectedTask(task)
        dispatch(resetTemplateStatus())
    }

    const cancelEdit = () => {
        setSelectedTask(null)
    }

    const handleDelete = async (task) => {
        const answer = window.confirm(
            "Delete this ready task?"
        )

        if (!answer) {
            return
        }

        const result = await dispatch(
            deleteTemplateThunk(task._id)
        )

        if (deleteTemplateThunk.fulfilled.match(result)) {
            if (selectedTask &&
                selectedTask._id === task._id) {
                setSelectedTask(null)
            }

            dispatch(getTemplatesThunk())
        }
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Manage Ready Tasks</h1>

                <Button
                    tag={Link}
                    to="/admin"
                    color="light"
                >
                    Back to Dashboard
                </Button>
            </div>

            {message && (
                <Alert color={isError ? "danger" : "success"}>
                    {message}
                </Alert>
            )}

            <Row className="g-4">
                <Col lg="4">
                    <AdminTaskForm
                        selectedTask={selectedTask}
                        cancelEdit={cancelEdit}
                    />
                </Col>

                <Col lg="8">
                    <div className="task-panel">
                        <h3>
                            Ready Tasks ({templates.length})
                        </h3>

                        {isLoading ? (
                            <div className="text-center p-3">
                                <Spinner />
                                <p>Loading ready tasks...</p>
                            </div>
                        ) : (
                            <>
                                {templates.length === 0 && !isError && (
                                    <p>No ready tasks yet.</p>
                                )}

                                {templates.map((task) => (
                                    <div
                                        className="task-item"
                                        key={task._id}
                                    >
                                        <h4>{task.title}</h4>

                                        <span className="task-category">
                                            {task.category}
                                        </span>

                                        <p>{task.notes}</p>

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

export default AdminTasks