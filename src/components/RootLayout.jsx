import { Link, Outlet } from "react-router";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

function RootLayout() {
  return (
    <div>
      <AppBar position="static">
  <Toolbar>
  <Typography variant="h5" sx={{ flexGrow: 1 }}>
    MyStore
  </Typography>

  <Button color="inherit" component={Link} to="/">
    Home
  </Button>

  <Button color="inherit" component={Link} to="/products">
    Products
  </Button>

  <Button color="inherit" component={Link} to="/cart">
    Cart
  </Button>
</Toolbar>
</AppBar>

     <Box
  component="main"
  sx={{
    backgroundColor: "#f5f5f5",
    minHeight: "80vh",
    padding: 3,
  }}
>
  <Outlet />
</Box>


    <Box
  component="footer"
  sx={{
    backgroundColor: "#1976d2",
    color: "white",
    padding: 3,
    textAlign: "center",
  }}
>
  <Typography variant="body2">
    © 2026 MyStore. All rights reserved.
  </Typography>
</Box>
    </div>
  );
}

export default RootLayout;