
import { Container, Button } from "react-bootstrap";
import { useAuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const { userProfile } = useAuthContext();
    const navigate = useNavigate();
    const { logout } = useAuthContext();
    const handleLogout = () => {
        logout();
        navigate('/home');
    };

    return (
        <Container className="mt-5">
            <h1>Perfil</h1>
            <div className="my-4">
                <p><strong>Email:</strong> {userProfile?.email}</p>
            </div>
            <Button variant="danger" onClick={handleLogout}>
                Cerrar Sesión
            </Button>
        </Container>
    );
};

export default Profile;