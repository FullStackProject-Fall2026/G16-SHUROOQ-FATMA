import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Card,
    CardBody,
    Col,
    Container,
    Row
} from "reactstrap"

function AdminHome() {
    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    return (
        <Container fluid className="welcome-page">
            <div className="welcome-heading">
                <h1>Admin Dashboard</h1>
                <p>Welcome, {currentUser.fullName}!</p>
            </div>

            <Row className="g-4">
                <Col md="6">
                    <Link
                        to="/admin/users"
                        className="welcome-option"
                    >
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>Manage Users</h3>
                                <p>View user accounts.</p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>

                <Col md="6">
                    <Link
                        to="/admin/tasks"
                        className="welcome-option"
                    >
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>Manage Ready Tasks</h3>
                                <p>
                                    Add, edit and delete ready task templates.
                                </p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>
            </Row>
        </Container>
    )
}

export default AdminHome