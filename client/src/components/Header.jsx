import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { Button, Container, Form, Input } from "reactstrap"

import { logout } from "../features/userSlice.jsx"
import { logoutFromServer } from "../authClient.js"
import logo from "../assets/focusflow-logo.png"

function Header() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [searchText, setSearchText] = useState("")
    const [isLoggingOut, setIsLoggingOut] = useState(false)

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const handleSearch = (event) => {
        event.preventDefault()

        if (searchText.trim() === "") {
            navigate("/tasks")
            return
        }

        navigate(
            "/search?search=" +
            encodeURIComponent(searchText.trim())
        )
    }

    const handleLogout = async () => {
        setIsLoggingOut(true)

        try {
            await logoutFromServer()

            dispatch(logout())
            setSearchText("")
            navigate("/login")
        } catch {
            window.alert(
                "Could not log out. Please try again!"
            )
        } finally {
            setIsLoggingOut(false)
        }
    }

    return (
        <header className="header">
            <Container fluid className="header-content">
                <Link to="/" className="logo">
                    <img
                        src={logo}
                        alt="Focus Flow logo"
                    />

                    <span>Focus Flow</span>
                </Link>

                {currentUser.userId &&
                    currentUser.role !== "admin" && (
                        <Form
                            className="header-search"
                            onSubmit={handleSearch}
                            role="search"
                        >
                            <Input
                                type="search"
                                aria-label="Search my tasks"
                                placeholder="Search my tasks..."
                                value={searchText}
                                onChange={(event) =>
                                    setSearchText(
                                        event.target.value
                                    )
                                }
                            />

                            <Button
                                color="dark"
                                type="submit"
                            >
                                Search
                            </Button>
                        </Form>
                    )}

                <nav className="navigation">
                    {currentUser.userId ? (
                        <>
                            <Link
                                to={
                                    currentUser.role === "admin"
                                        ? "/admin"
                                        : "/welcome"
                                }
                            >
                                {currentUser.role === "admin"
                                    ? "Dashboard"
                                    : "Welcome"}
                            </Link>

                            {currentUser.role !== "admin" && (
                                <>
                                    <Link to="/history">
                                        History
                                    </Link>

                                    <Link to="/study-location">
                                        Study Location
                                    </Link>
                                </>
                            )}

                            <Link to="/profile">
                                My Profile
                            </Link>

                            <span className="header-name">
                                {currentUser.fullName}
                            </span>

                            <Button
                                color="dark"
                                size="sm"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                            >
                                {isLoggingOut
                                    ? "Logging out..."
                                    : "Logout"}
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/">Home</Link>

                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Create Account
                            </Link>
                        </>
                    )}
                </nav>
            </Container>
        </header>
    )
}

export default Header
