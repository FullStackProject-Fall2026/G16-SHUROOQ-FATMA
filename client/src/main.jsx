import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Provider } from "react-redux"

import "bootstrap/dist/css/bootstrap.css"
import "./index.css"

import App from "./App.jsx"
import focusFlowStore from "./store/focusFlowStore.jsx"

import { setupAuthentication } from "./authClient.js"
import { logout } from "./features/userSlice.jsx"

setupAuthentication(() => {
    focusFlowStore.dispatch(logout())
})

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={focusFlowStore}>
            <App />
        </Provider>
    </StrictMode>
)
