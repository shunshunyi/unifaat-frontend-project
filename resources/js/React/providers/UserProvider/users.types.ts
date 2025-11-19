import { UserModel } from "@app/js/app.types";

type LoadingAction = {
    type: "SET_LOADING";
    payload: boolean;
}

type ChangePageAction = {
    type: "CHANGE_PAGE";
    payload: number;
}

type UpdateUsersAction = {
    type: "UPDATE_USERS";
    payload: {
        users: UserModel[];
        currentPage: number;
        totalPages: number;
        totalUsers: number;
        limit: number;
    };
}

export type UserProviderProps = {
    children: React.ReactNode
}

export type UserContextValues = {
    state: UserState;
    dispatch: React.Dispatch<UserActions>;
}

export type UserState = {
    users: UserModel[];
    currentPage: number;
    totalPages: number;
    totalUsers: number;
    limit: number;
    loading: boolean;
}

export type UserActions = LoadingAction | ChangePageAction | UpdateUsersAction;
