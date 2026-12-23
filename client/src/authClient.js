import axios from "axios"

const API_URL = (
    import.meta.env.VITE_API_URL ||
    "https://fullstack-final-project-server.onrender.com"
).replace(/\/$/, "")

let sessionToken = null
let logoutHandler = () => {}
let installed = false

function isServerRequest(config) {
    try {
        const url = new URL(
            config.url,
            config.baseURL || API_URL
        )

        return url.origin === new URL(API_URL).origin
    } catch {
        return false
    }
}

export function setupAuthentication(onLogout) {
    logoutHandler = onLogout

    if (installed) return

    installed = true

    axios.interceptors.request.use((config) => {
        const knownServers = [
            "https://fullstack-final-project-server.onrender.com",
            "http://localhost:3000"
        ]

        for (const server of knownServers) {
            if (
                config.url === server ||
                config.url?.startsWith(server + "/")
            ) {
                config.url =
                    API_URL + config.url.slice(server.length)

                break
            }
        }

        if (isServerRequest(config)) {
            config.authSessionToken = sessionToken

            if (sessionToken) {
                config.headers.Authorization =
                    "Bearer " + sessionToken
            }
        }

        return config
    })

    axios.interceptors.response.use(
        (response) => {
            if (isServerRequest(response.config)) {
                const path = new URL(
                    response.config.url,
                    API_URL
                ).pathname

                if (
                    path === "/userLogin" &&
                    response.data?.message === "Login Success!"
                ) {
                    sessionToken = response.data.token

                    const { token, ...user } = response.data

                    response.data = user
                }
            }

            return response
        },

        (error) => {
            if (
                error.response?.status === 401 &&
                isServerRequest(error.config) &&
                sessionToken &&
                error.config.authSessionToken === sessionToken
            ) {
                sessionToken = null
                logoutHandler()
            }

            return Promise.reject(error)
        }
    )
}

export async function logoutFromServer() {
    if (sessionToken) {
        await axios.post(API_URL + "/userLogout")
    }

    sessionToken = null
}
