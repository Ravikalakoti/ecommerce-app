import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  CircularProgress,
  Rating,
  Chip,
  Divider,
} from "@mui/material";
import type { Product } from "../types";
import { getProductById } from "../api/productApi";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  // useParams se URL ka :id nikalte hain — jaise /product/5 se "5" milega
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Container sx={{ mt: 4, textAlign: "center" }}>
        <Typography color="error">{error || "Product not found."}</Typography>
        <Button onClick={() => navigate("/")} sx={{ mt: 2 }}>
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={4}>
        {/* Left side — image */}
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={product.image}
            alt={product.title}
            sx={{ width: "100%", height: 400, objectFit: "contain" }}
          />
        </Grid>

        {/* Right side — details */}
        <Grid item xs={12} md={7}>
          <Chip label={product.category} color="primary" size="small" sx={{ mb: 2 }} />

          <Typography variant="h4" gutterBottom>
            {product.title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Rating value={product.rating.rate} precision={0.1} readOnly />
            <Typography variant="body2">({product.rating.count} reviews)</Typography>
          </Box>

          <Typography variant="h4" color="primary" sx={{ mb: 2 }}>
            ${product.price.toFixed(2)}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Typography variant="body1" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </Button>
            <Button variant="outlined" size="large" onClick={() => navigate("/cart")}>
              Go to Cart
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default ProductDetails;