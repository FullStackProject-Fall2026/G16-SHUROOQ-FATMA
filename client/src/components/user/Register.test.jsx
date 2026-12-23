import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import userEvent from "@testing-library/user-event";
import Register from "./Register";

const myStore = configureStore(
    {
        reducer: {
            user: (state = {
                currentUser: {},
                isLoading: false,
                isError: false,
                isSuccess: false,
                message: null
            }) => state
        }
    }
)

describe("To test the Register component", () => {

    const renderRegister = () => {
        render(
            <Provider store={myStore}>
                <BrowserRouter>
                    <Register />
                </BrowserRouter>
            </Provider>
        )
    }

    it("3. Shows an error for a short password", async () => {
        renderRegister()

        const user = userEvent.setup()

        const inputPassword = screen.getByLabelText("Password")

        await user.type(inputPassword, "Ab12")
        await user.tab()

        expect(
            await screen.findByText(
                "Password must be at least 8 characters"
            )
        ).toBeInTheDocument()
    })

    it("4. Shows an error when passwords do not match", async () => {
        renderRegister()

        const user = userEvent.setup()

        const inputPassword = screen.getByLabelText("Password")

        const inputConfirmPassword = screen.getByLabelText(
            "Confirm Password"
        )

        await user.type(inputPassword, "Study123@")

        await user.type(
            inputConfirmPassword,
            "Different123@"
        )

        await user.tab()

        expect(
            await screen.findByText("Passwords must match")
        ).toBeInTheDocument()
    })

})