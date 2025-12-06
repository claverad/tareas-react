
import { Container, Button } from "react-bootstrap";

const Profile = () => {
    const handleLogout = () => {
        alert("Sesión cerrada");
    };

    return (
        <Container className="mt-5">
            <h1>Perfil</h1>
            <div className="my-4">
                <p><strong>Email:</strong>cliente@example.com</p>
            </div>
            <Button variant="danger" onClick={handleLogout}>
                Cerrar Sesión
            </Button>
        </Container>
    );
};

export default Profile;