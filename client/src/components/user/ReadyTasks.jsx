import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Card,
    CardBody,
    Col,
    Container,
    FormGroup,
    Input,
    Label,
    Row,
    Spinner
} from "reactstrap"

import { getTemplatesThunk } from "../../features/templateSlice.jsx"
import { addTaskThunk } from "../../features/taskSlice.jsx"

function ReadyTasks() {
    const dispatch = useDispatch()

    const [category, setCategory] = useState("All")
    const [message, setMessage] = useState("")
    const [isError, setIsError] = useState(false)
    const [addingTaskId, setAddingTaskId] = useState("")

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const {
        templates,
        isLoading,
        isError: loadError,
        message: loadMessage
    } = useSelector((state) => state.template)

    useEffect(() => {
        dispatch(getTemplatesThunk())
    }, [dispatch])

    const filteredTasks = templates.filter((task) => {
        return category === "All" || task.category === category
    })

    const handleAdd = async (task) => {
        setMessage("")
        setIsError(false)
        setAddingTaskId(task._id)

        const newTask = {
            userId: currentUser.userId,
            title: task.title,
            category: task.category,
            notes: task.notes || "",
            dueDate: null,
            done: false
        }

        const result = await dispatch(addTaskThunk(newTask))

        if (addTaskThunk.fulfilled.match(result)) {
            setMessage("Task added! You can find it in My Tasks.")
        } else {
            setIsError(true)
            setMessage(result.payload || "Could not add the task!")
        }

        setAddingTaskId("")
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Ready Tasks</h1>

                <div className="task-buttons">
                    <Button
                        tag={Link}
                        to="/tasks"
                        color="dark"
                    >
                        My Tasks
                    </Button>

                    <Button
                        tag={Link}
                        to="/welcome"
                        color="light"
                    >
                        Back to Welcome
                    </Button>
                </div>
            </div>

            {loadError && (
                <Alert color="danger">{loadMessage}</Alert>
            )}

            {message && (
                <Alert color={isError ? "danger" : "success"}>
                    {message}
                </Alert>
            )}

            <div className="task-panel mb-4">
                <FormGroup className="mb-0">
                    <Label for="readyCategory">Category</Label>

                    <Input
                        id="readyCategory"
                        type="select"
                        value={category}
                        onChange={(event) =>
                            setCategory(event.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Home">Home</option>
                        <option value="College">College</option>
                        <option value="Personal">Personal</option>
                    </Input>
                </FormGroup>
            </div>

            {isLoading ? (
                <div className="text-center p-4">
                    <Spinner />
                    <p>Loading ready tasks...</p>
                </div>
            ) : (
                <>
                    <p>Ready Tasks ({filteredTasks.length})</p>

                    {filteredTasks.length === 0 && !loadError && (
                        <div className="task-panel">
                            <p>No ready tasks in this category.</p>
                        </div>
                    )}

                    <Row className="g-4">
                        {filteredTasks.map((task) => (
                            <Col md="6" lg="4" key={task._id}>
                                <Card className="h-100 border-0 rounded-4">
                                    <CardBody className="p-4">
                                        <h3 className="text-start">
                                            {task.title}
                                        </h3>

                                        <span className="task-category">
                                            {task.category}
                                        </span>

                                        <p>{task.notes}</p>

                                        <Button
                                            color="dark"
                                            disabled={addingTaskId !== ""}
                                            onClick={() => handleAdd(task)}
                                        >
                                            {addingTaskId === task._id
                                                ? "Adding..."
                                                : "Add to My Tasks"}
                                        </Button>
                                    </CardBody>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </>
            )}
        </Container>
    )
}

export default ReadyTasks