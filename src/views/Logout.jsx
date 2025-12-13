import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const Logout = () => {
    const { logout } = useAuthContext();
    const navigate = useNavigate();

    useEffect(() => {
        logout();
        navigate('/home');
    }, []);

    return <div>Cerrando sesión...</div>;
}

export default Logout;