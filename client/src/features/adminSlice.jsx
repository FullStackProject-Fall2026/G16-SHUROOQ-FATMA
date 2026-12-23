import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { logout } from "./userSlice.jsx"

export const getUsersThunk = createAsyncThunk(
    "adminSlice/getUsersThunk",
    async (_, { rejectWithValue }) => {
        try {
            const myResult = await axios.get(
                "https://fullstack-final-project-server.onrender.com/allUsers"
            )

            if (Array.isArray(myResult.data)) {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not load the users!")
        }
    }
)

const initialState = {
    users: [],
    message: null,
    isLoading: false,
    isError: false,
    isSuccess: false
}

const adminSlice = createSlice({
    name: "adminSlice",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(logout, () => {
                return initialState
            })

            .addCase(getUsersThunk.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })

            .addCase(getUsersThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.users = action.payload
            })

            .addCase(getUsersThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export default adminSlice.reducer
