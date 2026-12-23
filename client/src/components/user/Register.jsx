import { useEffect, useState } from "react"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Alert, Button, FormGroup, Label, Spinner } from "reactstrap"
import { RegisterValidation } from "../../validations/RegisterValidation.jsx"
import { registerThunk, resetStatus } from "../../features/userSlice.jsx"

function Register() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const dispatch = useDispatch()

    const { message, isLoading, isError, isSuccess } = useSelector(
        (state) => state.user
    )

    useEffect(() => {
        dispatch(resetStatus())
    }, [dispatch])

    const handleRegister = async (values, { resetForm }) => {
        const result = await dispatch(registerThunk(values))

        if (registerThunk.fulfilled.match(result)) {
            resetForm()
            setShowPassword(false)
            setShowConfirmPassword(false)
        }
    }

    return (
        <div className="account-card">
            <h1>Create Account</h1>

            {isError && (
                <Alert color="danger">{message}</Alert>
            )}

            {isSuccess && (
                <Alert color="success">
                    {message} You can sign in now.
                </Alert>
            )}

            <Formik
                initialValues={{
                    fullName: "",
                    email: "",
                    password: "",
                    confirmPassword: ""
                }}
                validationSchema={RegisterValidation}
                onSubmit={handleRegister}
            >
                <Form>
                    <FormGroup>
                        <Label for="registerName">Full Name</Label>

                        <Field
                            id="registerName"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="fullName"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="registerEmail">Email</Label>

                        <Field
                            id="registerEmail"
                            name="email"
                            type="email"
                            autoComplete="email"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="email"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="registerPassword">Password</Label>

                        <div className="input-group">
                            <Field
                                id="registerPassword"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="new-password"
                                className="form-control"
                            />

                            <Button
                                type="button"
                                outline
                                color="secondary"
                                onClick={() =>
                                    setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </Button>
                        </div>

                        <ErrorMessage
                            name="password"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="confirmPassword">
                            Confirm Password
                        </Label>

                        <div className="input-group">
                            <Field
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword
                                    ? "text"
                                    : "password"}
                                autoComplete="new-password"
                                className="form-control"
                            />

                            <Button
                                type="button"
                                outline
                                color="secondary"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )}
                            >
                                {showConfirmPassword ? "Hide" : "Show"}
                            </Button>
                        </div>

                        <ErrorMessage
                            name="confirmPassword"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <Button
                        color="dark"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading
                            ? <Spinner size="sm" />
                            : "Create Account"}
                    </Button>

                    <p className="mt-3">
                        <Link to="/login">
                            Already have an account? Sign In
                        </Link>
                    </p>
                </Form>
            </Formik>
        </div>
    )
}

export default Register