import { Link } from "react-router-dom"
import { Col, Container, Row } from "reactstrap"
import logo from "../assets/focusflow-logo.png"

function Home() {
    return (
        <Container fluid className="home-page">
            <Row className="align-items-center g-4">
                <Col md="6" className="text-center">
                    <img
                        src={logo}
                        alt="Focus Flow"
                        className="home-logo"
                    />
                </Col>

                <Col md="6">
                    <h1>Focus Flow</h1>
                    <p>Your day, organized.</p>

                    <div className="home-buttons">
                        <Link
                            to="/register"
                            className="btn btn-dark"
                        >
                            Let's get started!
                        </Link>

                        <Link
                            to="/login"
                            className="btn btn-light"
                        >
                            Already have an account? Log in
                        </Link>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}

export default Home