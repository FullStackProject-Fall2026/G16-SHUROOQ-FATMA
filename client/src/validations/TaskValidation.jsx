import * as yup from "yup"

export const TaskValidation = yup.object({
    title: yup.string()
        .trim()
        .required("Task title is required"),

    category: yup.string()
        .required("Select a category")
        .oneOf(
            ["Home", "College", "Personal"],
            "Select a valid category"
        ),

    dueDate: yup.date()
        .nullable()
        .transform((value, originalValue) => {
            return originalValue === "" ? null : value
        })
        .typeError("Enter a valid date")
        .test(
            "not-past",
            "Choose today or a future date",
            (value) => {
                if (!value) return true

                const today = new Date()
                today.setHours(0, 0, 0, 0)

                return value >= today
            }
        ),

    notes: yup.string(),

    done: yup.boolean()
})
