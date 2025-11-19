import { createContext } from "react";
import { UserContextValues } from "./users.types";

export default createContext<UserContextValues | null>(null);
