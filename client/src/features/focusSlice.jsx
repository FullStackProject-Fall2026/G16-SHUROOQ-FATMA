import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { logout } from "./userSlice.jsx"

export const startSessionThunk = createAsyncThunk(
    "focusSlice/startSessionThunk",
    async (sessionData, { rejectWithValue }) => {
        try {
            const myResult = await axios.post(
                "https://fullstack-final-project-server.onrender.com/startSession",
                sessionData
            )

            if (myResult.data.message === "Session Started!") {
                return {
                    ...myResult.data,
                    taskId: sessionData.taskId,
                    durationMinutes: sessionData.durationMinutes
                }
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue(
                "Could not start the session!"
            )
        }
    }
)

export const endSessionThunk = createAsyncThunk(
    "focusSlice/endSessionThunk",
    async (sessionData, { rejectWithValue }) => {
        try {
            const myResult = await axios.put(
                "https://fullstack-final-project-server.onrender.com/endSession/" +
                sessionData.userId + "/" +
                sessionData.sessionId
            )

            if (myResult.data === "Session Saved!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue(
                "Could not save the session!"
            )
        }
    }
)

export const getSessionsThunk = createAsyncThunk(
    "focusSlice/getSessionsThunk",
    async (userId, { rejectWithValue }) => {
        try {
            const myResult = await axios.get(
                "https://fullstack-final-project-server.onrender.com/allSessions/" + userId
            )

            if (Array.isArray(myResult.data)) {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue(
                "Could not load the sessions!"
            )
        }
    }
)

export const deleteSessionThunk = createAsyncThunk(
    "focusSlice/deleteSessionThunk",
    async (sessionData, { rejectWithValue }) => {
        try {
            const myResult = await axios.delete(
                "https://fullstack-final-project-server.onrender.com/deleteSession/" +
                sessionData.userId + "/" +
                sessionData.sessionId
            )

            if (myResult.data === "Session Deleted!") {
                return {
                    sessionId: sessionData.sessionId,
                    message: myResult.data
                }
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue(
                "Could not delete the session!"
            )
        }
    }
)

const initialState = {
    activeSession: null,
    sessions: [],
    message: null,
    isLoading: false,
    isSaving: false,
    isDeleting: false,
    isError: false
}

const focusSlice = createSlice({
    name: "focusSlice",
    initialState,

    reducers: {
        resetFocusStatus: (state) => {
            state.message = null
            state.isError = false
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(logout, () => {
                return initialState
            })

            // Start session
            .addCase(startSessionThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.message = null
            })
            .addCase(
                startSessionThunk.fulfilled,
                (state, action) => {
                    state.isSaving = false
                    state.activeSession = action.payload
                    state.message = action.payload.message
                }
            )
            .addCase(
                startSessionThunk.rejected,
                (state, action) => {
                    state.isSaving = false
                    state.isError = true
                    state.message = action.payload
                }
            )

            // End session
            .addCase(endSessionThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.message = null
            })
            .addCase(
                endSessionThunk.fulfilled,
                (state, action) => {
                    state.isSaving = false
                    state.activeSession = null
                    state.message = action.payload
                }
            )
            .addCase(
                endSessionThunk.rejected,
                (state, action) => {
                    state.isSaving = false
                    state.isError = true
                    state.message = action.payload
                }
            )

            // Show sessions
            .addCase(getSessionsThunk.pending, (state) => {
                state.isLoading = true
            })
            .addCase(
                getSessionsThunk.fulfilled,
                (state, action) => {
                    state.isLoading = false
                    state.sessions = action.payload

                    const runningSession =
                        action.payload.find((session) => {
                            return session.endedAt === null
                        })

                    if (!state.activeSession && runningSession) {
                        state.activeSession = {
                            sessionId: runningSession._id,
                            taskId: runningSession.taskId,
                            durationMinutes:
                                runningSession.durationMinutes,
                            startedAt: runningSession.startedAt
                        }
                    }
                }
            )
            .addCase(
                getSessionsThunk.rejected,
                (state, action) => {
                    state.isLoading = false
                    state.isError = true
                    state.message = action.payload
                }
            )

            // Delete session
            .addCase(deleteSessionThunk.pending, (state) => {
                state.isDeleting = true
                state.isError = false
                state.message = null
            })
            .addCase(
                deleteSessionThunk.fulfilled,
                (state, action) => {
                    state.isDeleting = false

                    state.sessions = state.sessions.filter(
                        (session) => {
                            return session._id !==
                                action.payload.sessionId
                        }
                    )

                    state.message = action.payload.message
                }
            )
            .addCase(
                deleteSessionThunk.rejected,
                (state, action) => {
                    state.isDeleting = false
                    state.isError = true
                    state.message = action.payload
                }
            )
    }
})

export const { resetFocusStatus } = focusSlice.actions
export default focusSlice.reducer
