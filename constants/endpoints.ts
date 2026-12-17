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
        CREATE: "/todos",
        UPDATE: (id: number) => `/todos/${id}`,
    }
}
