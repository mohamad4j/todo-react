export const ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        LOGOUT: "/auth/logout",
    },
    USER: {
        ME: "/user/me",
    },
    CATEGORY: {
        CREATE: "/categories",
        DELETE: (id: number) => `/categories/${id}`,
        UPDATE: (id: number) => `/categories/${id}`,
    },
    TASK: {
        ALL: "/todos",
        CREATE: "/todos",
        UPDATE: (id: number) => `/todos/${id}`,
        UPDATE_STATUS: (id: number) => `/todos/${id}/status`,
        DELETE: (id: number) => `/todos/${id}`,
    }
}
