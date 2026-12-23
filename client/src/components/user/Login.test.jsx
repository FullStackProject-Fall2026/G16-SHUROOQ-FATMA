import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import userEvent from "@testing-library/user-event";
import Login from "./Login";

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

describe("To test the Login component", () => {

    const renderLogin = () => {
        render(
            <Provider store={myStore}>
                <BrowserRouter>
                    <Login />
                </BrowserRouter>
            </Provider>
        )
    }

    it("1. Shows an error for an invalid email", async () => {
        renderLogin()

        const user = userEvent.setup()

        const inputEmail = screen.getByLabelText("Email")

        await user.type(inputEmail, "wrong-email")
        await user.tab()

        expect(
            await screen.findByText("Enter a valid email")
        ).toBeInTheDocument()
    })

    it("2. Shows an error when password is empty", async () => {
        renderLogin()

        const user = userEvent.setup()

        const inputPassword = screen.getByLabelText("Password")

        await user.click(inputPassword)
        await user.tab()

        expect(
            await screen.findByText("Password is required")
        ).toBeInTheDocument()
    })

})