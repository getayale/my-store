
import { useParams, useNavigate } from "react-router";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import products from "../data/products";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function ProductDetails() {
  const { dispatch } = useContext(CartContext);

  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (product) => product.id === Number(productId)
  );

  if (!product) {
    return (
      <Container sx={{ py: 5 }}>
        <Typography variant="h4" color="error">
          Product not found!
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/products")}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  function handleAddToCart() {
    dispatch({
      type: "ADD_TO_CART",
      product: product,
    });

    navigate("/cart");
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Card sx={{ borderRadius: 3, p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <CardMedia
              component="img"
              image={product.image}
              alt={product.name}
              sx={{
                height: { xs: 280, md: 400 },
                objectFit: "contain",
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Box>
              <Typography
                variant="overline"
                color="text.secondary"
              >
                {product.category}
              </Typography>

              <Typography
                variant="h3"
                fontWeight="bold"
                sx={{ mb: 2 }}
              >
                {product.name}
              </Typography>

              <Typography
                variant="h4"
                color="primary"
                fontWeight="bold"
                sx={{ mb: 3 }}
              >
                {product.price} ETB
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4 }}
              >
                Explore this product and add it to your shopping cart.
              </Typography>

              <Button
                variant="contained"
                color="success"
                size="large"
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>
    </Container>
  );
}

export default ProductDetails;
