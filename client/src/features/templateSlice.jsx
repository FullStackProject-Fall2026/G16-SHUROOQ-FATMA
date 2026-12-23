import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { logout } from "./userSlice.jsx"

export const getTemplatesThunk = createAsyncThunk(
    "templateSlice/getTemplatesThunk",
    async (_, { rejectWithValue }) => {
        try {
            const myResult = await axios.get(
                "https://fullstack-final-project-server.onrender.com/allTemplates"
            )

            if (Array.isArray(myResult.data)) {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not load the ready tasks!")
        }
    }
)

export const addTemplateThunk = createAsyncThunk(
    "templateSlice/addTemplateThunk",
    async (taskData, { rejectWithValue }) => {
        try {
            const myResult = await axios.post(
                "https://fullstack-final-project-server.onrender.com/addTemplate",
                taskData
            )

            if (myResult.data === "Ready Task Added!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not add the ready task!")
        }
    }
)

export const updateTemplateThunk = createAsyncThunk(
    "templateSlice/updateTemplateThunk",
    async (taskData, { rejectWithValue }) => {
        try {
            const myResult = await axios.put(
                "https://fullstack-final-project-server.onrender.com/updateTemplate/" +
                taskData.taskId,
                taskData
            )

            if (myResult.data === "Ready Task Updated!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not update the ready task!")
        }
    }
)

export const deleteTemplateThunk = createAsyncThunk(
    "templateSlice/deleteTemplateThunk",
    async (taskId, { rejectWithValue }) => {
        try {
            const myResult = await axios.delete(
                "https://fullstack-final-project-server.onrender.com/deleteTemplate/" + taskId
            )

            if (myResult.data === "Ready Task Deleted!") {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not delete the ready task!")
        }
    }
)

const initialState = {
    templates: [],
    message: null,
    isLoading: false,
    isSaving: false,
    isError: false,
    isSuccess: false
}

const templateSlice = createSlice({
    name: "templateSlice",
    initialState,

    reducers: {
        resetTemplateStatus: (state) => {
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

            .addCase(getTemplatesThunk.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getTemplatesThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.templates = action.payload
            })
            .addCase(getTemplatesThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(addTemplateThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(addTemplateThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(addTemplateThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(updateTemplateThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(updateTemplateThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(updateTemplateThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(deleteTemplateThunk.pending, (state) => {
                state.isSaving = true
                state.isError = false
                state.isSuccess = false
                state.message = null
            })
            .addCase(deleteTemplateThunk.fulfilled, (state, action) => {
                state.isSaving = false
                state.isSuccess = true
                state.message = action.payload
            })
            .addCase(deleteTemplateThunk.rejected, (state, action) => {
                state.isSaving = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export const { resetTemplateStatus } = templateSlice.actions
export default templateSlice.reducer
