import * as yup from "yup"

export const ProfileValidation = yup.object({
    fullName: yup.string()
        .trim()
        .required("Full name is required")
})