import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

export const registerThunk = createAsyncThunk(
    "userSlice/registerThunk",
    async (userData, { rejectWithValue }) => {
        try {
            const newUser = {
                fullName: userData.fullName.trim(),
                email: userData.email.trim().toLowerCase(),
                password: userData.password
            }

            const myResult = await axios.post(
                "https://fullstack-final-project-server.onrender.com/addUser",
                newUser
            )

            if (myResult.data === "New User Added!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not connect to the server!")
        }
    }
)

export const loginThunk = createAsyncThunk(
    "userSlice/loginThunk",
    async (userData, { rejectWithValue }) => {
        try {
            const loginDetails = {
                email: userData.email.trim().toLowerCase(),
                password: userData.password
            }

            const myResult = await axios.post(
                "https://fullstack-final-project-server.onrender.com/userLogin",
                loginDetails
            )

            if (myResult.data.message === "Login Success!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not connect to the server!")
        }
    }
)


export const updateUserThunk = createAsyncThunk(
    "userSlice/updateUserThunk",
    async (userData, { rejectWithValue }) => {
        try {
            const myResult = await axios.put(
                "https://fullstack-final-project-server.onrender.com/updateUser/" +
                userData.userId,
                {
                    fullName: userData.fullName.trim()
                }
            )

            if (myResult.data === "User Updated!") {
                return {
                    fullName: userData.fullName.trim(),
                    message: myResult.data
                }
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not update your profile!")
        }
    }
)

const initialState = {
    currentUser: {},
    message: null,
    isLoading: false,
    isError: false,
    isSuccess: false
}

const userSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers: {
        logout: (state) => {
            state.currentUser = {}
            state.message = null
            state.isLoading = false
            state.isError = false
            state.isSuccess = false
        },

        resetStatus: (state) => {
            state.message = null
            state.isError = false
            state.isSuccess = false
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(registerThunk.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(registerThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(registerThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(loginThunk.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.currentUser = action.payload
                state.message = action.payload.message
            })
            .addCase(loginThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(updateUserThunk.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })

            .addCase(updateUserThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.currentUser.fullName = action.payload.fullName
                state.message = action.payload.message
            })

            .addCase(updateUserThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export const { logout, resetStatus } = userSlice.actions
export default userSlice.reducer
