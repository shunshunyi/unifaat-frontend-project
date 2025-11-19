import { UserActions, UserState } from "./users.types";

export function usersReducer(
    state: UserState,
    action: UserActions
): UserState {
    switch (action.type) {
        case "SET_LOADING":
            return {
                ...state,
                loading: action.payload
            };
        
        case "CHANGE_PAGE":
            return {
                ...state,
                currentPage: action.payload
            };
        
        case "UPDATE_USERS":
            return {
                ...state,
                users: action.payload.users,
                currentPage: action.payload.currentPage,
                totalPages: action.payload.totalPages,
                totalUsers: action.payload.totalUsers,
                limit: action.payload.limit,
                loading: false
            };
        
        default:
            return state;
    }
}
