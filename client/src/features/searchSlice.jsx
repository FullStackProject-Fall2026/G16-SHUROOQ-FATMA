import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { logout } from "./userSlice.jsx"

export const searchTasksThunk = createAsyncThunk(
    "searchSlice/searchTasksThunk",
    async (searchData, { rejectWithValue }) => {
        try {
            const myResult = await axios.get(
                "https://fullstack-final-project-server.onrender.com/searchTasks/" +
                searchData.userId,
                {
                    params: {
                        search: searchData.searchText
                    }
                }
            )

            if (Array.isArray(myResult.data)) {
                return myResult.data
            }

            return rejectWithValue(myResult.data)
        } catch (error) {
            return rejectWithValue("Could not search the tasks!")
        }
    }
)

const initialState = {
    results: [],
    message: null,
    isLoading: false,
    isError: false
}

const searchSlice = createSlice({
    name: "searchSlice",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(logout, () => {
                return initialState
            })
            .addCase(searchTasksThunk.pending, (state) => {
                state.isLoading = true
                state.isError = false
                state.message = null
                state.results = []
            })
            .addCase(searchTasksThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.results = action.payload
            })
            .addCase(searchTasksThunk.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export default searchSlice.reducer
