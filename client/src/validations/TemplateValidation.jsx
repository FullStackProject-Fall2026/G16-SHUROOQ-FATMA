import * as yup from "yup"

export const TemplateValidation = yup.object({
    title: yup.string()
        .trim()
        .required("Task title is required"),

    category: yup.string()
        .required("Select a category")
        .oneOf(
            ["Home", "College", "Personal"],
            "Select a valid category"
        ),

    notes: yup.string()
})