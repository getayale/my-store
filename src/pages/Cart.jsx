
import { useCallback, useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Cart() {
  const { cartItems, dispatch } = useContext(CartContext);

  const handleRemove = useCallback((productId) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      productId: productId,
    });
  }, [dispatch]);

  const handleIncrease = useCallback((productId) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      productId: productId,
    });
  }, [dispatch]);

  const handleDecrease = useCallback((productId) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      productId: productId,
    });
  }, [dispatch]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    );
  }, [cartItems]);

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
        Shopping Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Box textAlign="center" sx={{ py: 8 }}>
          <ShoppingCartIcon
            sx={{ fontSize: 70, color: "text.secondary", mb: 2 }}
          />

          <Typography variant="h5" fontWeight="bold">
            Your cart is empty
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Add some products to start shopping!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            {cartItems.map((product) => (
              <Card key={product.id} sx={{ mb: 3, borderRadius: 3 }}>
                <Grid container alignItems="center" spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.name}
                      sx={{
                        height: 180,
                        objectFit: "contain",
                        p: 2,
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={8}>
                    <CardContent>
                      <Typography variant="h6" fontWeight="bold">
                        {product.name}
                      </Typography>

                      <Typography color="primary" fontWeight="bold" sx={{ mt: 1 }}>
                        {product.price} ETB
                      </Typography>

                      <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Subtotal: {product.price * product.quantity} ETB
                      </Typography>

                      <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
                        <IconButton
                          color="error"
                          onClick={() => handleDecrease(product.id)}
                        >
                          <RemoveIcon />
                        </IconButton>

                        <Typography fontWeight="bold" sx={{ mx: 2 }}>
                          {product.quantity}
                        </Typography>

                        <IconButton
                          color="primary"
                          onClick={() => handleIncrease(product.id)}
                        >
                          <AddIcon />
                        </IconButton>

                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleRemove(product.id)}
                          sx={{ ml: 2 }}
                        >
                          Remove
                        </Button>
                      </Box>
                    </CardContent>
                  </Grid>
                </Grid>
              </Card>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
                Order Summary
              </Typography>

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography color="text.secondary">
                  Total Items
                </Typography>

                <Typography fontWeight="bold">
                  {cartItems.reduce(
                    (sum, product) => sum + product.quantity,
                    0
                  )}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6" fontWeight="bold">
                  Total Price
                </Typography>

                <Typography variant="h6" color="primary" fontWeight="bold">
                  {totalPrice} ETB
                </Typography>
              </Box>

              <Button
                variant="contained"
                color="success"
                fullWidth
                size="large"
                sx={{ mt: 3 }}
              >
                Checkout
              </Button>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}

export default Cart;
