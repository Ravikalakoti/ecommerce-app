import { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Divider,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const handlePlaceOrder = () => {
    if (!name.trim() || !address.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    placeOrder(cartItems, totalPrice);
    clearCart();
    navigate("/orders"); // order place hone ke baad orders page pe bhej do
  };

  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h5">Your cart is empty.</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/")}>
          Go Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      <Paper sx={{ p: 3 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          label="Full Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Shipping Address"
          fullWidth
          margin="normal"
          multiline
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h6">Total</Typography>
          <Typography variant="h6">${totalPrice.toFixed(2)}</Typography>
        </Box>

        <Button variant="contained" fullWidth size="large" onClick={handlePlaceOrder}>
          Place Order
        </Button>
      </Paper>
    </Container>
  );
}

export default Checkout;