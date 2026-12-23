import { configureStore } from "@reduxjs/toolkit"

import userReducer from "../features/userSlice.jsx"
import taskReducer from "../features/taskSlice.jsx"
import templateReducer from "../features/templateSlice.jsx"
import adminReducer from "../features/adminSlice.jsx"
import focusReducer from "../features/focusSlice.jsx"
import searchReducer from "../features/searchSlice.jsx"

const focusFlowStore = configureStore({
    reducer: {
        user: userReducer,
        task: taskReducer,
        template: templateReducer,
        admin: adminReducer,
        focus: focusReducer,
        search: searchReducer
    }
})

export default focusFlowStore