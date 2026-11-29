
import { Link, Outlet } from "react-router";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

function Products() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        Our Products
      </Typography>

      <Box
        component="nav"
        sx={{
          display: "flex",
          gap: 2,
          mb: 4,
          flexWrap: "wrap",
        }}
      >
        <Button component={Link} to="/products" variant="contained">
          All Products
        </Button>

        <Button
          component={Link}
          to="/products/electronics"
          variant="outlined"
        >
          Electronics
        </Button>

        <Button
          component={Link}
          to="/products/clothing"
          variant="outlined"
        >
          Clothing
        </Button>
      </Box>

      <Outlet />
    </Container>
  );
}

export default Products;
