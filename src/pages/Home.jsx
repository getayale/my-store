
import { Link } from "react-router";

import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

import StoreData from "../components/StoreData";

function Home() {
  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box
        sx={{
          backgroundColor: "#e3f2fd",
          borderRadius: 4,
          padding: { xs: 4, md: 7 },
          textAlign: "center",
          mb: 5,
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
          color="primary"
          gutterBottom
        >
          Welcome to MyStore
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Your favorite online shopping destination.
        </Typography>

        <Button
          component={Link}
          to="/products"
          variant="contained"
          size="large"
          startIcon={<ShoppingBagIcon />}
        >
          Shop Now
        </Button>
      </Box>

      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
 
      </Typography>

    
    </Container>
  );
}

export default Home;
