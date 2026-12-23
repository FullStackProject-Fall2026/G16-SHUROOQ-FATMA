import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useSearchParams } from "react-router-dom"

import {
    Alert,
    Button,
    Container,
    Spinner
} from "reactstrap"

import { searchTasksThunk } from "../../features/searchSlice.jsx"

function SearchTasks() {
    const dispatch = useDispatch()

    const [searchParams] = useSearchParams()
    const searchText = searchParams.get("search") || ""

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const {
        results,
        message,
        isLoading,
        isError
    } = useSelector((state) => state.search)

    useEffect(() => {
        dispatch(
            searchTasksThunk({
                userId: currentUser.userId,
                searchText: searchText
            })
        )
    }, [dispatch, currentUser.userId, searchText])

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Search My Tasks</h1>

                <Button tag={Link} to="/tasks" color="light">
                    View All Tasks
                </Button>
            </div>

            <div className="task-panel">
                <p>
                    Results for: <strong>{searchText}</strong>
                </p>

                {isError ? (
                    <Alert color="danger">{message}</Alert>
                ) : isLoading ? (
                    <Spinner />
                ) : (
                    <>
                        <h3>Results ({results.length})</h3>

                        {results.length === 0 && (
                            <p>No tasks found.</p>
                        )}

                        {results.map((task) => (
                            <div className="task-item" key={task._id}>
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

                                <p className="mb-0">
                                    Status: {task.done
                                        ? "Completed"
                                        : "Pending"}
                                </p>
                            </div>
                        ))}
                    </>
                )}
            </div>
        </Container>
    )
}

export default SearchTasks