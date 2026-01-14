import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

type LoginType = {
    name : string,
    mobile_no : string,
    login_pin : string
}

type LoginContextType = {
    user_login : LoginType | null,
    login : (name : string, mobile_no : string, login_pin : string) => void,
    logout : () => void,
    isAuthenticated : boolean
}

export const LoginContext = createContext<LoginContextType | undefined>(undefined)

export const LoginProvider = ({children} : {children : ReactNode}) => {
    const [user_login, setUserLogin ] = useState<LoginType | null>(null)

    const login = (name : string, mobile_no : string, login_pin : string) => {
        setUserLogin({ name, mobile_no, login_pin })
    }

    const logout = () => {
        setUserLogin(null)
    }

    return (
        <LoginContext.Provider value={{ user_login, login, logout, isAuthenticated : !!user_login }}>
            {children}
        </LoginContext.Provider>
    )
}

export const useUser = () => {
    const context = useContext(LoginContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};