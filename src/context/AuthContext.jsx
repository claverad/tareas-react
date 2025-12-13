
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const user = { username: "admin@admin.cl", password: "123456" }
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login = (username, password) => {
        if (username === user.username && password === user.password) {
            setIsAuthenticated(true);
            return true;
        } else {
            throw new Error("Usuario o contraseña incorrectos");
            return false;
        }
    }

    const logout = () => {
        setIsAuthenticated(false);
        return true;
    }

    const value = { user, isAuthenticated, login, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};


