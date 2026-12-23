import { useSelector } from "react-redux"
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes
} from "react-router-dom"

import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./components/Home.jsx"
import AboutDevelopers from "./components/AboutDevelopers.jsx"

import Register from "./components/user/Register.jsx"
import Login from "./components/user/Login.jsx"
import Welcome from "./components/user/Welcome.jsx"
import Profile from "./components/user/Profile.jsx"
import MyTasks from "./components/user/MyTasks.jsx"
import ReadyTasks from "./components/user/ReadyTasks.jsx"
import FocusSession from "./components/user/FocusSession.jsx"
import Calendar from "./components/user/Calendar.jsx"
import SearchTasks from "./components/user/SearchTasks.jsx"
import History from "./components/user/History.jsx"
import StudyLocation from "./components/user/StudyLocation.jsx"

import AdminHome from "./components/admin/AdminHome.jsx"
import AdminTasks from "./components/admin/AdminTasks.jsx"
import AdminUsers from "./components/admin/AdminUsers.jsx"

function App() {
    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    return (
        <BrowserRouter>
            <div className="website">
                <Header />

                <main className="main-content">
                    <Routes>
                        <Route
                            path="/"
                            element={<Home />}
                        />

                        <Route
                            path="/about"
                            element={<AboutDevelopers />}
                        />

                        <Route
                            path="/register"
                            element={currentUser.userId
                                ? <Navigate
                                    to={currentUser.role === "admin"
                                        ? "/admin"
                                        : "/welcome"}
                                    replace
                                />
                                : <Register />}
                        />

                        <Route
                            path="/login"
                            element={currentUser.userId
                                ? <Navigate
                                    to={currentUser.role === "admin"
                                        ? "/admin"
                                        : "/welcome"}
                                    replace
                                />
                                : <Login />}
                        />

                        <Route
                            path="/welcome"
                            element={currentUser.userId
                                ? <Welcome />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/profile"
                            element={currentUser.userId
                                ? <Profile />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/tasks"
                            element={currentUser.userId
                                ? <MyTasks />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/ready-tasks"
                            element={currentUser.userId
                                ? <ReadyTasks />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/focus"
                            element={currentUser.userId
                                ? <FocusSession />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/calendar"
                            element={currentUser.userId
                                ? <Calendar />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/search"
                            element={currentUser.userId
                                ? <SearchTasks />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/history"
                            element={currentUser.userId
                                ? <History />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/study-location"
                            element={currentUser.userId
                                ? <StudyLocation />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/admin"
                            element={currentUser.userId &&
                                currentUser.role === "admin"
                                ? <AdminHome />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/admin/tasks"
                            element={currentUser.userId &&
                                currentUser.role === "admin"
                                ? <AdminTasks />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/admin/users"
                            element={currentUser.userId &&
                                currentUser.role === "admin"
                                ? <AdminUsers />
                                : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                        />
                    </Routes>
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App
