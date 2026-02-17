import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Add from "./components/Add";
import Feed from "./components/Feed";
import Navbar from "./components/Navbar";
import Rightbar from "./components/Rightbar";
import Sidebar from "./components/Sidebar";
import { Box, createTheme, Stack, ThemeProvider } from "@mui/material";
import Login from "./components/Login";
import { useSelector } from "react-redux";

function App() {
  const [mode, setMode] = useState("light");

  const theme = createTheme({
    palette: {
      mode: mode,
    },
  });

  const isAuth = useSelector((state) => state.auth.user);

  return (
    <ThemeProvider theme={theme}>
      <Box bgcolor={"background.default"} color={"text.primary"}>
        <Routes>
          <Route
            path="/login"
            element={isAuth ? <Navigate to="/" /> : <Login />}
          />

          <Route
            path="/"
            element={
              isAuth ? (
                <>
                  <Navbar />
                  <Stack
                    direction="row"
                    spacing={2}
                    justifyContent="space-between"
                  >
                    <Sidebar setMode={setMode} mode={mode} />
                    <Feed />
                    <Rightbar />
                  </Stack>
                  <Add />
                </>
              ) : (
                <Navigate to="/login" />
              ) 
            }
          />
        </Routes>
      </Box>
    </ThemeProvider>
  );
}

export default App;
