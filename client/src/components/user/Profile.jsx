import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"

import {
    Alert,
    Button,
    Col,
    Container,
    FormGroup,
    Label,
    Progress,
    Row,
    Spinner
} from "reactstrap"

import {
    updateUserThunk,
    resetStatus
} from "../../features/userSlice.jsx"

import { getTasksThunk } from "../../features/taskSlice.jsx"
import { ProfileValidation } from "../../validations/ProfileValidation.jsx"

function Profile() {
    const dispatch = useDispatch()

    const [isEditing, setIsEditing] = useState(false)

    const {
        currentUser,
        message,
        isLoading,
        isError
    } = useSelector((state) => state.user)

    const {
        tasks,
        isLoading: tasksLoading,
        isError: tasksError,
        message: tasksMessage
    } = useSelector((state) => state.task)

    useEffect(() => {
        dispatch(resetStatus())

        if (currentUser.role !== "admin") {
            dispatch(getTasksThunk(currentUser.userId))
        }
    }, [dispatch, currentUser.userId, currentUser.role])

    const completedTasks = tasks.filter((task) => {
        return task.done === true
    }).length

    const pendingTasks = tasks.length - completedTasks

    const progress = tasks.length > 0
        ? Math.round((completedTasks / tasks.length) * 100)
        : 0

    const handleUpdate = async (values) => {
        const result = await dispatch(
            updateUserThunk({
                userId: currentUser.userId,
                fullName: values.fullName
            })
        )

        if (updateUserThunk.fulfilled.match(result)) {
            setIsEditing(false)
        }
    }

    const handleEdit = () => {
        dispatch(resetStatus())
        setIsEditing(true)
    }

    const handleCancel = () => {
        dispatch(resetStatus())
        setIsEditing(false)
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>My Profile</h1>

                <Button
                    tag={Link}
                    to={currentUser.role === "admin"
                        ? "/admin"
                        : "/welcome"}
                    color="light"
                >
                    {currentUser.role === "admin"
                        ? "Back to Dashboard"
                        : "Back to Welcome"}
                </Button>
            </div>

            {message && (
                <Alert color={isError ? "danger" : "success"}>
                    {message}
                </Alert>
            )}

            <Row className="g-4">
                <Col lg={currentUser.role === "admin" ? "12" : "4"}>
                    <div className="task-panel">
                        <div className="profile-avatar">
                            {currentUser.fullName
                                .trim()
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <h3 className="text-center">
                            {currentUser.fullName}
                        </h3>

                        <p className="text-center profile-email">
                            {currentUser.email}
                        </p>

                        <hr />

                        <h5>Account Details</h5>

                        {isEditing ? (
                            <Formik
                                initialValues={{
                                    fullName: currentUser.fullName
                                }}
                                validationSchema={ProfileValidation}
                                onSubmit={handleUpdate}
                            >
                                <Form>
                                    <FormGroup>
                                        <Label for="profileName">
                                            Full Name
                                        </Label>

                                        <Field
                                            id="profileName"
                                            name="fullName"
                                            type="text"
                                            className="form-control"
                                        />

                                        <ErrorMessage
                                            name="fullName"
                                            component="p"
                                            className="text-danger mt-1"
                                        />
                                    </FormGroup>

                                    <div className="task-buttons">
                                        <Button
                                            color="dark"
                                            type="submit"
                                            disabled={isLoading}
                                        >
                                            {isLoading
                                                ? <Spinner size="sm" />
                                                : "Save Changes"}
                                        </Button>

                                        <Button
                                            color="secondary"
                                            type="button"
                                            disabled={isLoading}
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </Form>
                            </Formik>
                        ) : (
                            <>
                                <div className="profile-details">
                                    <h6>Full Name</h6>
                                    <p>{currentUser.fullName}</p>
                                </div>

                                <div className="profile-details">
                                    <h6>Email</h6>
                                    <p>{currentUser.email}</p>
                                </div>

                                <Button
                                    color="dark"
                                    onClick={handleEdit}
                                >
                                    Edit Profile
                                </Button>
                            </>
                        )}
                    </div>
                </Col>

                {currentUser.role !== "admin" && (
                    <Col lg="8">
                        <div className="task-panel">
                            <h3>My Progress</h3>

                            {tasksLoading ? (
                                <div className="text-center p-3">
                                    <Spinner />
                                    <p>Loading progress...</p>
                                </div>
                            ) : tasksError ? (
                                <Alert color="danger">
                                    {tasksMessage}
                                </Alert>
                            ) : (
                                <>
                                    <Row className="g-3">
                                        <Col sm="4">
                                            <div className="profile-stat">
                                                <h2>{tasks.length}</h2>
                                                <p>Total Tasks</p>
                                            </div>
                                        </Col>

                                        <Col sm="4">
                                            <div className="profile-stat">
                                                <h2>{completedTasks}</h2>
                                                <p>Completed</p>
                                            </div>
                                        </Col>

                                        <Col sm="4">
                                            <div className="profile-stat">
                                                <h2>{pendingTasks}</h2>
                                                <p>Pending</p>
                                            </div>
                                        </Col>
                                    </Row>

                                    <div className="mt-4">
                                        <h5>Task Completion</h5>

                                        <Progress
                                            value={progress}
                                            color="success"
                                            aria-label="Task completion"
                                        />

                                        <p className="mt-2">
                                            {progress}% of your tasks completed
                                        </p>
                                    </div>

                                    {tasks.length === 0 ? (
                                        <p>
                                            Add your first task to start
                                            tracking your progress.
                                        </p>
                                    ) : pendingTasks === 0 ? (
                                        <p>
                                            Well done! You completed all
                                            your tasks.
                                        </p>
                                    ) : (
                                        <p>
                                            You have {pendingTasks} tasks
                                            left to complete.
                                        </p>
                                    )}

                                    <Button
                                        tag={Link}
                                        to="/tasks"
                                        color="dark"
                                    >
                                        View My Tasks
                                    </Button>
                                </>
                            )}
                        </div>
                    </Col>
                )}
            </Row>
        </Container>
    )
}

export default Profile