import {
  Container,
  Typography,
  Box,
  Button,
  IconButton,
  Divider,
  Paper,
  Grid,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  // Agar cart khali hai
  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h5" gutterBottom>
          Your cart is empty.
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")} sx={{ mt: 2 }}>
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>

      {cartItems.map((item) => (
        <Paper key={item.id} sx={{ p: 2, mb: 2 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Image */}
            <Grid item xs={3} sm={2}>
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{ width: "100%", height: 80, objectFit: "contain" }}
              />
            </Grid>

            {/* Title + price */}
            <Grid item xs={9} sm={4}>
              <Typography variant="subtitle1" noWrap>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ${item.price.toFixed(2)} each
              </Typography>
            </Grid>

            {/* Quantity controls */}
            <Grid item xs={6} sm={3}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton size="small" onClick={() => decreaseQuantity(item.id)}>
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography>{item.quantity}</Typography>
                <IconButton size="small" onClick={() => increaseQuantity(item.id)}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
            </Grid>

            {/* Subtotal + remove */}
            <Grid item xs={6} sm={3} sx={{ textAlign: "right" }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </Typography>
              <IconButton color="error" size="small" onClick={() => removeFromCart(item.id)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Grid>
          </Grid>
        </Paper>
      ))}

      <Divider sx={{ my: 3 }} />

      {/* Total + checkout */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 3 }}>
        <Typography variant="h5">Total: ${totalPrice.toFixed(2)}</Typography>
        <Button variant="contained" size="large" onClick={() => navigate("/checkout")}>
          Proceed to Checkout
        </Button>
      </Box>
    </Container>
  );
}

export default Cart;