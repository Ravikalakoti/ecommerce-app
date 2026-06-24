import { Card, CardMedia, CardContent, CardActions, Typography, Button, Rating, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        height: 420,                  // FIXED height — ye sabse important hai
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{
          height: 180,                 // FIXED image height
          width: "100%",
          objectFit: "contain",
          padding: 2,
          cursor: "pointer",
          flexShrink: 0,                // image kabhi shrink nahi hogi
        }}
        onClick={() => navigate(`/product/${product.id}`)}
      />

      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          paddingBottom: 0,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            fontSize: "0.95rem",
            height: "44px",            // FIXED — line-height * 2 lines
            lineHeight: "22px",
          }}
        >
          {product.title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
          <Rating value={product.rating.rate} precision={0.1} readOnly size="small" />
          <Typography variant="caption">({product.rating.count})</Typography>
        </Box>

        <Typography variant="h6" sx={{ mt: "auto", mb: 1 }}>
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>

      <CardActions sx={{ flexShrink: 0 }}>
        <Button size="small" variant="contained" fullWidth onClick={() => addToCart(product)}>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;