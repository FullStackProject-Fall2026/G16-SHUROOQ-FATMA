import { Link } from "react-router-dom"

function Footer() {
    return (
        <footer className="footer">
            <div>
                <h5>Focus Flow</h5>
                <p>Your day, organized.</p>
            </div>

            <div className="d-flex flex-wrap gap-3">
                <Link to="/">Home</Link>

                <Link to="/about">
                    About the Developers
                </Link>
            </div>

            <p>
                © {new Date().getFullYear()} Focus Flow
            </p>
        </footer>
    )
}

export default Footer
