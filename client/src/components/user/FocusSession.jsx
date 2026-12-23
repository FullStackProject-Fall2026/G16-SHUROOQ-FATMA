import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Col,
    Container,
    Form,
    FormGroup,
    Input,
    Label,
    Row,
    Spinner
} from "reactstrap"

import { getTasksThunk } from "../../features/taskSlice.jsx"

import {
    startSessionThunk,
    endSessionThunk,
    getSessionsThunk,
    deleteSessionThunk,
    resetFocusStatus
} from "../../features/focusSlice.jsx"

function FocusSession() {
    const dispatch = useDispatch()

    const [taskId, setTaskId] = useState("")
    const [duration, setDuration] = useState(25)
    const [secondsLeft, setSecondsLeft] = useState(0)
    const [isEnding, setIsEnding] = useState(false)

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const {
        tasks,
        isLoading: tasksLoading,
        isError: tasksError,
        message: tasksMessage
    } = useSelector((state) => state.task)

    const {
        activeSession,
        sessions,
        message,
        isLoading,
        isSaving,
        isDeleting,
        isError
    } = useSelector((state) => state.focus)

    useEffect(() => {
        dispatch(resetFocusStatus())
        dispatch(getTasksThunk(currentUser.userId))
        dispatch(getSessionsThunk(currentUser.userId))
    }, [dispatch, currentUser.userId])

    useEffect(() => {
        if (!activeSession) {
            return
        }

        const updateTimer = () => {
            const finishTime =
                new Date(activeSession.startedAt).getTime() +
                activeSession.durationMinutes * 60000

            const remaining = Math.ceil(
                (finishTime - Date.now()) / 1000
            )

            setSecondsLeft(Math.max(0, remaining))
        }

        updateTimer()

        const timer = setInterval(updateTimer, 1000)

        return () => {
            clearInterval(timer)
        }
    }, [activeSession])

    const availableTasks = tasks.filter((task) => {
        return task.done === false
    })

    const activeTask = activeSession
        ? tasks.find((task) => {
            return task._id === activeSession.taskId
        })
        : null

    const displaySeconds = activeSession
        ? secondsLeft
        : duration * 60

    const minutes = Math.floor(displaySeconds / 60)
        .toString()
        .padStart(2, "0")

    const seconds = (displaySeconds % 60)
        .toString()
        .padStart(2, "0")

    const handleStart = async (event) => {
        event.preventDefault()

        const result = await dispatch(
            startSessionThunk({
                userId: currentUser.userId,
                taskId: taskId,
                durationMinutes: duration
            })
        )

        if (startSessionThunk.fulfilled.match(result)) {
            dispatch(getSessionsThunk(currentUser.userId))
        }
    }

    const handleEnd = async () => {
        setIsEnding(true)

        const result = await dispatch(
            endSessionThunk({
                userId: currentUser.userId,
                sessionId: activeSession.sessionId
            })
        )

        if (endSessionThunk.fulfilled.match(result)) {
            await dispatch(
                getSessionsThunk(currentUser.userId)
            )
        }

        setIsEnding(false)
    }

    const handleDelete = (session) => {
        if (!session.endedAt) {
            return
        }

        const answer = window.confirm(
            "Delete this focus session? The task will not be deleted."
        )

        if (!answer) {
            return
        }

        dispatch(
            deleteSessionThunk({
                userId: currentUser.userId,
                sessionId: session._id
            })
        )
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Focus Timer</h1>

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

            {tasksError && (
                <Alert color="danger">
                    {tasksMessage}
                </Alert>
            )}

            <Row className="g-4">
                <Col lg="5">
                    <div className="task-panel">
                        <h3>Start a Focus Session</h3>

                        {isLoading || tasksLoading ? (
                            <Spinner />
                        ) : activeSession ? (
                            <>
                                <p>
                                    Task: {activeTask
                                        ? activeTask.title
                                        : "Selected task"}
                                </p>

                                <p>
                                    Duration:{" "}
                                    {activeSession.durationMinutes} minutes
                                </p>

                                <p>
                                    Finish this session before starting
                                    another one.
                                </p>
                            </>
                        ) : (
                            <Form onSubmit={handleStart}>
                                <FormGroup>
                                    <Label for="focusTask">
                                        Choose a task
                                    </Label>

                                    <Input
                                        id="focusTask"
                                        type="select"
                                        value={taskId}
                                        onChange={(event) =>
                                            setTaskId(event.target.value)}
                                        required
                                    >
                                        <option value="">
                                            Select a task
                                        </option>

                                        {availableTasks.map((task) => (
                                            <option
                                                key={task._id}
                                                value={task._id}
                                            >
                                                {task.title}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>

                                <fieldset className="mb-3">
                                    <legend className="fs-6">
                                        Focus duration
                                    </legend>

                                    {[25, 45, 60].map((time) => (
                                        <FormGroup check key={time}>
                                            <Input
                                                id={"duration-" + time}
                                                type="radio"
                                                name="duration"
                                                value={time}
                                                checked={duration === time}
                                                onChange={(event) =>
                                                    setDuration(
                                                        Number(event.target.value)
                                                    )}
                                            />

                                            <Label
                                                check
                                                for={"duration-" + time}
                                            >
                                                {time} minutes
                                            </Label>
                                        </FormGroup>
                                    ))}
                                </fieldset>

                                {availableTasks.length === 0 && (
                                    <p>
                                        Add an unfinished task in{" "}
                                        <Link to="/tasks">
                                            My Tasks
                                        </Link>
                                        {" "}to start a session.
                                    </p>
                                )}

                                <Button
                                    type="submit"
                                    color="dark"
                                    disabled={
                                        isSaving ||
                                        isDeleting ||
                                        availableTasks.length === 0
                                    }
                                >
                                    {isSaving ? "Starting..." : "Start"}
                                </Button>
                            </Form>
                        )}
                    </div>
                </Col>

                <Col lg="7">
                    <div className="task-panel text-center">
                        <h3>Time to Focus</h3>

                        <div
                            className="focus-clock"
                            aria-live="off"
                        >
                            {minutes}:{seconds}
                        </div>

                        {activeSession ? (
                            <>
                                <p>
                                    {secondsLeft === 0
                                        ? "Time is up! Save your session and take a break."
                                        : "Stay focused on your selected task."}
                                </p>

                                <Button
                                    color="dark"
                                    disabled={
                                        isSaving ||
                                        isEnding ||
                                        isDeleting
                                    }
                                    onClick={handleEnd}
                                >
                                    {isEnding
                                        ? "Saving..."
                                        : secondsLeft === 0
                                            ? "Save Session"
                                            : "End Session Early"}
                                </Button>
                            </>
                        ) : (
                            <p>
                                Select a task and press Start.
                            </p>
                        )}

                        <p className="mt-3 mb-0">
                            Take a short break after your focus session.
                        </p>
                    </div>
                </Col>
            </Row>

            <div className="task-panel mt-4">
                <h3>
                    My Focus Sessions ({sessions.length})
                </h3>

                {isDeleting && (
                    <p role="status">
                        Deleting session...
                    </p>
                )}

                {isLoading ? (
                    <Spinner />
                ) : sessions.length === 0 ? (
                    <p>No focus sessions yet.</p>
                ) : (
                    sessions.map((session) => {
                        const task = tasks.find((item) => {
                            return item._id === session.taskId
                        })

                        return (
                            <div
                                className="task-item"
                                key={session._id}
                            >
                                <h5>
                                    {task
                                        ? task.title
                                        : "Task no longer available"}
                                </h5>

                                <p>
                                    Duration:{" "}
                                    {session.durationMinutes} minutes
                                </p>

                                <p>
                                    Started:{" "}
                                    {new Date(session.startedAt)
                                        .toLocaleString()}
                                </p>

                                <p className="mb-0">
                                    Status: {!session.endedAt
                                        ? "In progress"
                                        : session.completed
                                            ? "Completed"
                                            : "Ended early"}
                                </p>

                                {session.endedAt && (
                                    <Button
                                        color="danger"
                                        size="sm"
                                        className="mt-3"
                                        disabled={
                                            isDeleting ||
                                            isSaving ||
                                            isEnding
                                        }
                                        onClick={() =>
                                            handleDelete(session)}
                                    >
                                        Delete
                                    </Button>
                                )}
                            </div>
                        )
                    })
                )}
            </div>
        </Container>
    )
}

export default FocusSession