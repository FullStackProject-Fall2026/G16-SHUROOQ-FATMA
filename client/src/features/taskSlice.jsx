import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { logout } from "./userSlice.jsx"


export const getTasksThunk = createAsyncThunk(
    "taskSlice/getTasksThunk",
    async (userId, { rejectWithValue }) => {
        try {
            const myResult = await axios.get(
                "https://fullstack-final-project-server.onrender.com/allTasks/" + userId
            )

            if (Array.isArray(myResult.data)) {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not load the tasks!")
        }
    }
)

export const addTaskThunk = createAsyncThunk(
    "taskSlice/addTaskThunk",
    async (taskData, { rejectWithValue }) => {
        try {
            const myResult = await axios.post(
                "https://fullstack-final-project-server.onrender.com/addTask",
                taskData
            )

            if (myResult.data === "Task Added!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not add the task!")
        }
    }
)

export const updateTaskThunk = createAsyncThunk(
    "taskSlice/updateTaskThunk",
    async (taskData, { rejectWithValue }) => {
        try {
            const myResult = await axios.put(
                "https://fullstack-final-project-server.onrender.com/updateTask/" +
                taskData.userId + "/" + taskData.taskId,
                taskData
            )

            if (myResult.data === "Task Updated!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not update the task!")
        }
    }
)

export const deleteTaskThunk = createAsyncThunk(
    "taskSlice/deleteTaskThunk",
    async (taskData, { rejectWithValue }) => {
        try {
            const myResult = await axios.delete(
                "https://fullstack-final-project-server.onrender.com/deleteTask/" +
                taskData.userId + "/" + taskData.taskId
            )

            if (myResult.data === "Task Deleted!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not delete the task!")
        }
    }
)

const initialState = {
    tasks: [],
    message: null,
    isLoading: false,
    isSaving: false,
    isError: false,
    isSuccess: false
}

const taskSlice = createSlice({
    name: "taskSlice",
    initialState,

    reducers: {
        setTasks: (state, action) => {
            state.tasks = action.payload
        },

        resetTaskStatus: (state) => {
            state.message = null
            state.isError = false
            state.isSuccess = false
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(logout, () => {
                return initialState
            })

            .addCase(getTasksThunk.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getTasksThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.tasks = action.payload
            })
            .addCase(getTasksThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(addTaskThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(addTaskThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(addTaskThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(updateTaskThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(updateTaskThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(updateTaskThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(deleteTaskThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(deleteTaskThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(deleteTaskThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export const { setTasks, resetTaskStatus } = taskSlice.actions
export default taskSlice.reducer
