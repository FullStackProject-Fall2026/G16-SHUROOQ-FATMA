import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

import {
    Alert,
    Button,
    Container,
    Spinner
} from "reactstrap"

import {
    getTasksThunk,
    resetTaskStatus
} from "../../features/taskSlice.jsx"

function Calendar() {
    const dispatch = useDispatch()

    const today = new Date()

    const [month, setMonth] = useState(today.getMonth())
    const [year, setYear] = useState(today.getFullYear())

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const {
        tasks,
        message,
        isLoading,
        isError
    } = useSelector((state) => state.task)

    useEffect(() => {
        dispatch(resetTaskStatus())
        dispatch(getTasksThunk(currentUser.userId))
    }, [dispatch, currentUser.userId])

    const weekDays = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ]

    const monthName = new Date(year, month, 1)
        .toLocaleString("en-US", {
            month: "long",
            year: "numeric"
        })

    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const numberOfCells = Math.ceil(
        (firstDay + daysInMonth) / 7
    ) * 7

    const calendarDays = []

    for (let index = 0; index < numberOfCells; index++) {
        const day = index - firstDay + 1

        if (day < 1 || day > daysInMonth) {
            calendarDays.push(null)
        } else {
            calendarDays.push(day)
        }
    }

    const previousMonth = () => {
        if (month === 0) {
            setMonth(11)
            setYear(year - 1)
        } else {
            setMonth(month - 1)
        }
    }

    const nextMonth = () => {
        if (month === 11) {
            setMonth(0)
            setYear(year + 1)
        } else {
            setMonth(month + 1)
        }
    }

    const showToday = () => {
        const date = new Date()

        setMonth(date.getMonth())
        setYear(date.getFullYear())
    }

    return (
        <Container fluid className="tasks-page">
            <div className="tasks-heading">
                <h1>Calendar</h1>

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

            {isError && (
                <Alert color="danger">{message}</Alert>
            )}

            <div className="calendar-panel">
                <div className="calendar-toolbar">
                    <h2>{monthName}</h2>

                    <div className="task-buttons">
                        <Button
                            color="secondary"
                            onClick={previousMonth}
                        >
                            Previous
                        </Button>

                        <Button color="dark" onClick={showToday}>
                            Today
                        </Button>

                        <Button
                            color="secondary"
                            onClick={nextMonth}
                        >
                            Next
                        </Button>
                    </div>
                </div>

                <div className="calendar-legend">
                    <span className="calendar-status pending">
                        Pending
                    </span>

                    <span className="calendar-status completed">
                        Completed
                    </span>
                </div>

                {isLoading ? (
                    <div className="text-center p-4">
                        <Spinner />
                        <p>Loading tasks...</p>
                    </div>
                ) : !isError ? (
                    <div className="calendar-scroll">
                        <div className="month-calendar">
                            {weekDays.map((day) => (
                                <div
                                    className="calendar-weekday"
                                    key={day}
                                >
                                    {day}
                                </div>
                            ))}

                            {calendarDays.map((day, index) => {
                                if (day === null) {
                                    return (
                                        <div
                                            className="calendar-day empty"
                                            key={"empty-" + index}
                                        />
                                    )
                                }

                                const dateText =
                                    year + "-" +
                                    String(month + 1).padStart(2, "0") +
                                    "-" +
                                    String(day).padStart(2, "0")

                                const dayTasks = tasks.filter((task) => {
                                    return task.dueDate &&
                                        task.dueDate.slice(0, 10) === dateText
                                })

                                const isToday =
                                    day === today.getDate() &&
                                    month === today.getMonth() &&
                                    year === today.getFullYear()

                                return (
                                    <div
                                        className="calendar-day"
                                        key={dateText}
                                    >
                                        <div
                                            className={isToday
                                                ? "calendar-date today"
                                                : "calendar-date"}
                                        >
                                            {day}
                                        </div>

                                        {dayTasks.map((task) => (
                                            <div
                                                key={task._id}
                                                className={task.done
                                                    ? "calendar-task completed"
                                                    : "calendar-task pending"}
                                            >
                                                <p className="calendar-task-title">
                                                    {task.title}
                                                </p>

                                                <p>{task.category}</p>

                                                <strong>
                                                    {task.done
                                                        ? "✓ Completed"
                                                        : "Pending"}
                                                </strong>
                                            </div>
                                        ))}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ) : null}

                <p className="mt-3 mb-0">
                    Tasks appear on their due dates. Update their
                    completion status from My Tasks.
                </p>
            </div>
        </Container>
    )
}

export default Calendar