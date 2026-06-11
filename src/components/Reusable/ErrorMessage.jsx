import { Box, Typography, Button } from "@mui/material";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";

function ErrorMessage({ message = "Something went wrong.", onRetry }) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "60vh",
                gap: 2,
                textAlign: "center",
                px: 2,
            }}
        >
            <ErrorRoundedIcon sx={{ fontSize: 60, color: "#d32f2f" }} />
            <Typography variant="h5" color="text.secondary">
                {message}
            </Typography>
            {onRetry && (
                <Button
                    variant="contained"
                    onClick={onRetry}
                    sx={{
                        backgroundColor: "#0E725D",
                        textTransform: "none",
                        fontWeight: "bold",
                        mt: 1,
                    }}
                >
                    Try Again
                </Button>
            )}
        </Box>
    );
}

export default ErrorMessage;
