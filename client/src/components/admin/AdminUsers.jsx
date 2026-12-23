import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Container,
    Spinner,
    Table
} from "reactstrap"

import { getUsersThunk } from "../../features/adminSlice.jsx"

function AdminUsers() {
    const dispatch = useDispatch()

    const {
        users,
        message,
        isLoading,
        isError
    } = useSelector((state) => state.admin)

    useEffect(() => {
        dispatch(getUsersThunk())
    }, [dispatch])

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Manage Users</h1>

                <Button
                    tag={Link}
                    to="/admin"
                    color="light"
                >
                    Back to Dashboard
                </Button>
            </div>

            {isError && (
                <Alert color="danger">{message}</Alert>
            )}

            <div className="task-panel">
                <h3>Users ({users.length})</h3>

                {isLoading ? (
                    <div className="text-center p-3">
                        <Spinner />
                        <p>Loading users...</p>
                    </div>
                ) : (
                    <>
                        {users.length === 0 && !isError && (
                            <p>No users found.</p>
                        )}

                        {users.length > 0 && (
                            <Table responsive striped>
                                <thead>
                                    <tr>
                                        <th>No.</th>
                                        <th>Full Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user, index) => (
                                        <tr key={user._id}>
                                            <td>{index + 1}</td>
                                            <td>{user.fullName}</td>
                                            <td>{user.email}</td>
                                            <td>{user.role}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        )}
                    </>
                )}
            </div>
        </Container>
    )
}

export default AdminUsers