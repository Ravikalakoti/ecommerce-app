import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 8, textAlign: "center" }}>
      <Typography variant="h2" gutterBottom>404</Typography>
      <Typography variant="h6" gutterBottom>Page Not Found</Typography>
      <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/")}>
        Go Home
      </Button>
    </Container>
  );
}

export default NotFound;