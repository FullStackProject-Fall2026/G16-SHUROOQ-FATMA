import { Formik, Form, Field, ErrorMessage } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { Button, FormGroup, Label, Spinner } from "reactstrap"

import { TaskValidation } from "../../validations/TaskValidation.jsx"

import {
    addTaskThunk,
    updateTaskThunk,
    getTasksThunk
} from "../../features/taskSlice.jsx"

function TaskForm({ selectedTask, cancelEdit }) {
    const dispatch = useDispatch()

    const currentUser = useSelector(
        (state) => state.user.currentUser
    )

    const isSaving = useSelector(
        (state) => state.task.isSaving
    )

    const initialValues = {
        title: selectedTask ? selectedTask.title : "",
        category: selectedTask ? selectedTask.category : "",
        dueDate: selectedTask && selectedTask.dueDate
            ? selectedTask.dueDate.slice(0, 10)
            : "",
        notes: selectedTask ? selectedTask.notes || "" : "",
        done: selectedTask ? selectedTask.done : false
    }

    const handleSave = async (values, { resetForm }) => {
        const taskData = {
            userId: currentUser.userId,
            title: values.title.trim(),
            category: values.category,
            dueDate: values.dueDate || null,
            notes: values.notes,
            done: values.done
        }

        if (selectedTask) {
            const result = await dispatch(
                updateTaskThunk({
                    ...taskData,
                    taskId: selectedTask._id
                })
            )

            if (updateTaskThunk.fulfilled.match(result)) {
                cancelEdit()
                dispatch(getTasksThunk(currentUser.userId))
            }
        } else {
            const result = await dispatch(
                addTaskThunk(taskData)
            )

            if (addTaskThunk.fulfilled.match(result)) {
                resetForm()
                dispatch(getTasksThunk(currentUser.userId))
            }
        }
    }

    return (
        <div className="task-panel">
            <h3>{selectedTask ? "Edit Task" : "Add Task"}</h3>

            <Formik
                enableReinitialize
                initialValues={initialValues}
                validationSchema={TaskValidation}
                onSubmit={handleSave}
            >
                <Form>
                    <FormGroup>
                        <Label for="taskTitle">Title</Label>

                        <Field
                            id="taskTitle"
                            name="title"
                            type="text"
                            className="form-control"
                            placeholder="Enter task title"
                        />

                        <ErrorMessage
                            name="title"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="taskCategory">Category</Label>

                        <Field
                            id="taskCategory"
                            name="category"
                            as="select"
                            className="form-select"
                        >
                            <option value="">Select a category</option>
                            <option value="Home">Home</option>
                            <option value="College">College</option>
                            <option value="Personal">Personal</option>
                        </Field>

                        <ErrorMessage
                            name="category"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="taskDate">Due Date</Label>

                        <Field
                            id="taskDate"
                            name="dueDate"
                            type="date"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="dueDate"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="taskNotes">Notes</Label>

                        <Field
                            id="taskNotes"
                            name="notes"
                            as="textarea"
                            rows="3"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="notes"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    {selectedTask && (
                        <FormGroup check className="mb-3">
                            <Field
                                id="taskDone"
                                name="done"
                                type="checkbox"
                                className="form-check-input"
                            />

                            <Label check for="taskDone">
                                Completed
                            </Label>
                        </FormGroup>
                    )}

                    <div className="task-buttons">
                        <Button
                            type="submit"
                            color="dark"
                            disabled={isSaving}
                        >
                            {isSaving
                                ? <Spinner size="sm" />
                                : selectedTask
                                    ? "Save Changes"
                                    : "Add Task"}
                        </Button>

                        {selectedTask && (
                            <Button
                                type="button"
                                color="secondary"
                                onClick={cancelEdit}
                                disabled={isSaving}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </Form>
            </Formik>
        </div>
    )
}

export default TaskForm