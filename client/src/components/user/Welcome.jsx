import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Card, CardBody, Col, Container, Row } from "reactstrap"

function Welcome() {
    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    return (
        <Container fluid className="welcome-page">
            <div className="welcome-heading">
                <h1>Welcome, {currentUser.fullName}!</h1>
                <p>What would you like to do today?</p>
            </div>

            <Row className="g-4">
                <Col md="6">
                    <Link to="/tasks" className="welcome-option">
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>My Tasks</h3>
                                <p>View and organize your tasks.</p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>

                <Col md="6">
                    <Link
                        to="/ready-tasks"
                        className="welcome-option"
                    >
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>Ready Tasks</h3>
                                <p>
                                    Choose a task from our ready templates.
                                </p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>

                <Col md="6">
                    <Link to="/calendar" className="welcome-option">
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>Calendar</h3>
                                <p>Plan your tasks and upcoming dates.</p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>

                <Col md="6">
                    <Link to="/focus" className="welcome-option">
                        <Card className="welcome-card">
                            <CardBody>
                                <h3>Focus Timer</h3>
                                <p>Choose a task and start focusing.</p>
                            </CardBody>
                        </Card>
                    </Link>
                </Col>
            </Row>
        </Container>
    )
}

export default Welcome