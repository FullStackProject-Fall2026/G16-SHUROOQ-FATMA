import { useEffect, useState } from "react"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { Alert, Button, FormGroup, Label, Spinner } from "reactstrap"
import { LoginValidation } from "../../validations/LoginValidation.jsx"
import { loginThunk, resetStatus } from "../../features/userSlice.jsx"

function Login() {
    const [showPassword, setShowPassword] = useState(false)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { message, isLoading, isError } = useSelector(
        (state) => state.user
    )

    useEffect(() => {
        dispatch(resetStatus())
    }, [dispatch])

    const handleLogin = async (values, { resetForm }) => {
        const result = await dispatch(loginThunk(values))

        if (loginThunk.fulfilled.match(result)) {
            resetForm()

            if (result.payload.role === "admin") {
                navigate("/admin", { replace: true })
            } else {
                navigate("/welcome", { replace: true })
            }
        }
    }

    return (
        <div className="account-card">
            <h1>Sign In</h1>

            {isError && (
                <Alert color="danger">{message}</Alert>
            )}

            <Formik
                initialValues={{
                    email: "",
                    password: ""
                }}
                validationSchema={LoginValidation}
                onSubmit={handleLogin}
            >
                <Form>
                    <FormGroup>
                        <Label for="loginEmail">Email</Label>

                        <Field
                            id="loginEmail"
                            name="email"
                            type="email"
                            autoComplete="username"
                            className="form-control"
                        />

                        <ErrorMessage
                            name="email"
                            component="p"
                            className="text-danger mt-1"
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="loginPassword">Password</Label>

                        <div className="input-group">
                            <Field
                                id="loginPassword"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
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

                    <Button
                        color="dark"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading
                            ? <Spinner size="sm" />
                            : "Sign In"}
                    </Button>

                    <p className="mt-3">
                        <Link to="/register">Create Account</Link>
                    </p>
                </Form>
            </Formik>
        </div>
    )
}

export default Login