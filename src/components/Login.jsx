import React, { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../feature/authSlice.js";

const Users = [
  {
    id: 1,
    email: "john@gmail.com",
    password: "1234",
  },
  {
    id: 2,
    email: "johndoe@gmail.com",
    password: "4321",
  },
];

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = Users.find(
      (u) => u.email === email && u.password === password,
    );

    if (user) {
      dispatch(login(user));
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <Box>
      <Container maxWidth="xs">
        <Paper elevation={3} sx={{ padding: 4, mt: 8 }}>
          <Typography variant="h5" align="center">
            Sign In
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Sign In
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default SignIn;
