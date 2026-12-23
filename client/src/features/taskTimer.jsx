import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    currentTime: Date.now()
}

const taskTimerSlice = createSlice({
    name: "taskTimer",
    initialState,
    reducers: {
        updateCurrentTime: (state) => {
            state.currentTime = Date.now()
        }
    }
})

export const { updateCurrentTime } = taskTimerSlice.actions

export default taskTimerSlice.reducer