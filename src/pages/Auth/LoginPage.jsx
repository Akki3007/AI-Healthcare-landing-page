import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Typography, TextField, Alert } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import Button from "../../components/Reusable/Button";
import { useAuth } from "../../context/AuthContext";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Email and password are required");
            return;
        }

        const success = login(email, password);
        if (success) {
            navigate("/", { replace: true });
        } else {
            setError("Invalid credentials");
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#F5FFFC",
                px: 2,
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    p: 6,
                    borderRadius: 4,
                    maxWidth: 420,
                    width: "100%",
                    textAlign: "center",
                }}
            >
                <LocalHospitalIcon sx={{ fontSize: 56, color: "#0E725D", mb: 1 }} />
                <Typography variant="h4" fontWeight="bold" color="#0D2B4D" mb={1}>
                    Welcome Back
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={4}>
                    Sign in to access AI Healthcare
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        sx={{ mb: 3 }}
                    />
                    <Button
                        type="submit"
                        fullWidth
                        sx={{
                            backgroundColor: "#0E725D",
                            py: 1.5,
                            "&:hover": { backgroundColor: "#0A5B49" },
                        }}
                    >
                        Sign In
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}

export default LoginPage;
