import React, { useReducer } from "react";
import { UserContextValues, UserProviderProps, UserState } from "./users.types";
import { usersReducer } from "./usersReducer";
import UsersContext from "./UsersContext";

const initialState: UserState = {
    users: [],
    currentPage: 1,
    totalPages: 0,
    totalUsers: 0,
    limit: 10,
    loading: false
};

export default function UsersProvider({ children }: UserProviderProps) {
    const [state, dispatch] = useReducer(usersReducer, initialState);

    const value: UserContextValues = {
        state,
        dispatch
    };

    return <UsersContext value={value}>{children}</UsersContext>;
}
