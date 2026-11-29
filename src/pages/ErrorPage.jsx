
import { Link } from "react-router";

import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import HomeIcon from "@mui/icons-material/Home";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";

function ErrorPage() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 2,
        }}
      >
        <ErrorOutlineIcon
          color="error"
          sx={{ fontSize: 90 }}
        />

        <Typography
          variant="h1"
          fontWeight="bold"
          color="primary"
        >
          404
        </Typography>

        <Typography variant="h4" fontWeight="bold">
          Page Not Found
        </Typography>

        <Typography color="text.secondary" variant="body1">
          Sorry, the page you are looking for doesn't exist.
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          startIcon={<HomeIcon />}
          sx={{ mt: 2 }}
        >
          Go back to Home
        </Button>
      </Box>
    </Container>
  );
}

export default ErrorPage;
