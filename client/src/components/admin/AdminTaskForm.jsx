import { Formik, Form, Field, ErrorMessage } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { Button, FormGroup, Label, Spinner } from "reactstrap"

import { TemplateValidation } from "../../validations/TemplateValidation.jsx"

import {
    addTemplateThunk,
    updateTemplateThunk,
    getTemplatesThunk
} from "../../features/templateSlice.jsx"

function AdminTaskForm({ selectedTask, cancelEdit }) {
    const dispatch = useDispatch()

    const isSaving = useSelector(
        (state) => state.template.isSaving
    )

    const initialValues = {
        title: selectedTask ? selectedTask.title : "",
        category: selectedTask ? selectedTask.category : "",
        notes: selectedTask ? selectedTask.notes || "" : ""
    }

    const handleSave = async (values, { resetForm }) => {
        const taskData = {
            title: values.title.trim(),
            category: values.category,
            notes: values.notes
        }

        if (selectedTask) {
            const result = await dispatch(
                updateTemplateThunk({
                    ...taskData,
                    taskId: selectedTask._id
                })
            )

            if (updateTemplateThunk.fulfilled.match(result)) {
                cancelEdit()
                dispatch(getTemplatesThunk())
            }
        } else {
            const result = await dispatch(
                addTemplateThunk(taskData)
            )

            if (addTemplateThunk.fulfilled.match(result)) {
                resetForm()
                dispatch(getTemplatesThunk())
            }
        }
    }

    return (
        <div className="task-panel">
            <h3>
                {selectedTask ? "Edit Ready Task" : "Add Ready Task"}
            </h3>

            <Formik
                enableReinitialize
                initialValues={initialValues}
                validationSchema={TemplateValidation}
                onSubmit={handleSave}
            >
                <Form>
                    <FormGroup>
                        <Label for="templateTitle">Title</Label>

                        <Field
                            id="templateTitle"
                            name="title"
                            type="text"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="title"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="templateCategory">
                            Category
                        </Label>

                        <Field
                            id="templateCategory"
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
                        <Label for="templateNotes">Notes</Label>

                        <Field
                            id="templateNotes"
                            name="notes"
                            as="textarea"
                            rows="3"
                            className="form-control"
                        />
                    </FormGroup>

                    <div className="task-buttons">
                        <Button
                            color="dark"
                            type="submit"
                            disabled={isSaving}
                        >
                            {isSaving
                                ? <Spinner size="sm" />
                                : selectedTask
                                    ? "Save Changes"
                                    : "Add Ready Task"}
                        </Button>

                        {selectedTask && (
                            <Button
                                color="secondary"
                                type="button"
                                disabled={isSaving}
                                onClick={cancelEdit}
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

export default AdminTaskForm