
import { createContext, useContext, useState, useEffect } from "react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AuthContext = createContext();

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userProfile, setUserProfile] = useState(null); // Almacenar datos del usuario

    // Verificar token al cargar la aplicación
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            checkPerfil();
        }
    }, []);

    // const login = (username, password) => {
    //     if (username === user.username && password === user.password) {
    //         setIsAuthenticated(true);
    //         return true;
    //     } else {
    //         throw new Error("Usuario o contraseña incorrectos");
    //         return false;
    //     }
    // }

    const login = async (email, password) => {
        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            });
            const data = await response.json();

            if (data.error || !response.ok) {
                // Traducir mensajes de error a español
                let errorMessage = "Error en el inicio de sesión";

                if (data.error === "user not found" || data.error === "User not found") {
                    errorMessage = "Usuario no encontrado";
                } else if (data.error === "invalid password" || data.error === "Invalid password") {
                    errorMessage = "Datos incorrectos";
                } else if (data.error) {
                    errorMessage = data.error;
                }

                toast.error(errorMessage);
                return false;
            }

            toast.success("¡Inicio de sesión exitoso!");
            localStorage.setItem("token", data.token);
            setIsAuthenticated(true);
            return true;
        } catch (error) {
            toast.error("Error de conexión con el servidor");
            return false;
        }
    }

    const register = async (email, password) => {
        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            });
            const data = await response.json();

            if (data.error || !response.ok) {
                toast.error(data?.error || "Error en el registro");
                return false;
            }

            toast.success("¡Registro exitoso!");
            localStorage.setItem("token", data.token);
            setIsAuthenticated(true);
            return true;
        } catch (error) {
            toast.error("Error de conexión con el servidor");
            return false;
        }
    }

    const checkPerfil = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setIsAuthenticated(false);
            setUserProfile(null);
            return null;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/me", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });
            const data = await response.json();

            if (data.error || !response.ok) {
                // Token inválido o expirado
                localStorage.removeItem("token");
                setIsAuthenticated(false);
                setUserProfile(null);
                toast.error(data?.error || "Sesión expirada");
                return null;
            }

            // Perfil obtenido exitosamente
            setUserProfile(data); // Almacenar datos del usuario
            setIsAuthenticated(true);
            console.log("Perfil del usuario:", data);
            return data;

        } catch (error) {
            localStorage.removeItem("token");
            setIsAuthenticated(false);
            setUserProfile(null);
            toast.error("Error de conexión con el servidor");
            return null;
        }
    }

    const logout = () => {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        setUserProfile(null);
        return true;
    }

    const value = {
        isAuthenticated,
        userProfile,
        login,
        logout,
        register,
        checkPerfil
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};


