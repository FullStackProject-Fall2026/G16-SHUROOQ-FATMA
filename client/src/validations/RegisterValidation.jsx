import * as yup from "yup"

export const RegisterValidation = yup.object({
    fullName: yup.string()
        .trim()
        .required("Full name is required"),

    email: yup.string()
        .required("Email is required")
        .email("Enter a valid email"),

    password: yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters"),

    confirmPassword: yup.string()
        .required("Confirm your password")
        .oneOf([yup.ref("password")], "Passwords must match")
})