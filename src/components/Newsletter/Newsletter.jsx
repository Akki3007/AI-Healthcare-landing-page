import { useState } from "react";
import { Box, Typography, Alert } from "@mui/material";
import InputField from "../Reusable/InputField";
import Button from "../Reusable/Button";
import { subscribeNewsletter } from "../../Services/apiService";

function Newsletter() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Email is required");
            return;
        }
        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
            setError("Invalid email address");
            return;
        }

        try {
            setLoading(true);
            await subscribeNewsletter(email);
            setSuccess("Subscribed successfully!");
            setEmail("");
        } catch {
            setError("Subscription failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                py: 8,
                px: { xs: 3, md: 12 },
                backgroundColor: "#0D2B4D",
                textAlign: "center",
            }}
        >
            <Typography variant="h4" fontWeight="bold" color="#fff" mb={2}>
                Subscribe to Our Newsletter
            </Typography>
            <Typography variant="body1" color="rgba(255,255,255,0.7)" mb={4}>
                Stay updated with the latest healthcare news and offers
            </Typography>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    gap: 2,
                    maxWidth: 500,
                    mx: "auto",
                    flexDirection: { xs: "column", sm: "row" },
                }}
            >
                <InputField
                    label="Email Address"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={error}
                    helperText={error}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            backgroundColor: "#fff",
                            borderRadius: "10px",
                        },
                    }}
                />
                <Button
                    type="submit"
                    disabled={loading}
                    sx={{
                        backgroundColor: "#0E725D",
                        minWidth: 140,
                        "&:hover": { backgroundColor: "#0A5B49" },
                    }}
                >
                    {loading ? "Subscribing..." : "Subscribe"}
                </Button>
            </Box>
            {success && (
                <Alert severity="success" sx={{ maxWidth: 500, mx: "auto", mt: 2 }}>
                    {success}
                </Alert>
            )}
        </Box>
    );
}

export default Newsletter;
