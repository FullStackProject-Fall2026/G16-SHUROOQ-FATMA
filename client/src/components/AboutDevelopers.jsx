import { Link } from "react-router-dom"
import { Button, Col, Container, Row } from "reactstrap"

function AboutDevelopers() {
    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>About the Developers</h1>

                <Button
                    tag={Link}
                    to="/"
                    color="light"
                >
                    Back to Home
                </Button>
            </div>

            <div className="task-panel mb-4">
                <h3>About Focus Flow</h3>

                <p>
                    Focus Flow is a full-stack application that helps
                    users organize tasks, plan their schedule, track
                    completed work, and record focus sessions.
                </p>

                <p className="mb-0">
                    Developed for CSSE4103 - Full Stack Web Development.
                </p>
            </div>

            <Row className="g-4">
                <Col lg="6">
                    <div className="task-panel h-100">
                        <h3>
                            SHUROOQ 'ABDALLAH KHALFAN AL SHUAILI
                        </h3>

                        <p>
                            <strong>Student ID:</strong> 16J21216
                        </p>

                        <h5>Role and Contributions</h5>

                        <ul>
                            <li>
                                User pages: My Tasks, Ready Tasks,
                                Calendar, Focus Timer, and History.
                            </li>

                            <li>
                                Connecting these features to Redux
                                and the backend.
                            </li>

                            <li>
                                Automated testing setup and
                                Docker configuration.
                            </li>

                            <li>
                                Render deployment and connecting
                                the client to the deployed server.
                            </li>
                        </ul>

                        <h5>Shared Contributions</h5>

                        <p className="mb-0">
                            Both members collaborated on planning,
                            reviewing the interface, integrating their
                            pages, testing the application, and
                            resolving issues.
                        </p>
                    </div>
                </Col>

                <Col lg="6">
                    <div className="task-panel h-100">
                        <h3>
                            FATMA SAID MOHAMMED AL SAQRI
                        </h3>

                        <p>
                            <strong>Student ID:</strong> 16S1991
                        </p>

                        <h5>Role and Contributions</h5>

                        <ul>
                            <li>
                                Admin pages: Admin Dashboard,
                                Manage Ready Tasks, and View Users.
                            </li>

                            <li>
                                User pages: Login, Register,
                                and My Profile.
                            </li>

                            <li>
                                Creating the shared GitHub repository
                                and managing collaborator access.
                            </li>
                        </ul>

                        <h5>Shared Contributions</h5>

                        <p className="mb-0">
                            Both members collaborated on planning,
                            reviewing the interface, integrating their
                            pages, testing the application, and
                            resolving issues.
                        </p>
                    </div>
                </Col>
            </Row>

            <div className="task-panel mt-4">
                <h3>Development Tools and Support</h3>

                <p>
                    Design and development tools supported prototype
                    creation, code drafting and explanations, testing,
                    troubleshooting, and deployment.
                </p>

                <ul className="mb-0">
                    <li>
                        Figma: used to design the application prototype
                        and plan the page layouts.
                    </li>

                    <li>
                        ChatGPT (AI tool): ChatGPT helped with development steps, React code
                        suggestions.
                    </li>
                </ul>
            </div>

            <div className="task-panel mt-4">
                <h3>References and Resources</h3>

                <ul className="mb-0">
                    <li>
                        Figma - prototype design.
                    </li>

                    <li>
                        React, Redux Toolkit, and React Router.
                    </li>

                    <li>
                        Node.js, Express, Mongoose, and MongoDB Atlas.
                    </li>

                    <li>
                        Bootstrap, Reactstrap, Formik, and Yup.
                    </li>

                    <li>
                        Vitest and React Testing Library.
                    </li>

                    <li>
                        GitHub, Docker, and Render documentation.
                    </li>

                    <li>
                        Browser Geolocation API and Google Maps.
                    </li>

                    <li>
                        ChatGPT - code assistance, debugging,
                        and explanations.
                    </li>

                    <li>
                        CSSE4103 instructor examples and course materials.
                    </li>

                    <li>
                        CSSE4103 Complete Project Guidelines
                        and Implementation Handbook.
                    </li>
                </ul>
            </div>
        </Container>
    )
}

export default AboutDevelopers
