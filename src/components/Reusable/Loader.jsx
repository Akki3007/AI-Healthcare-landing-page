import { Box, CircularProgress, Typography } from "@mui/material";

function Loader({ message = "Loading..." }) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "60vh",
                gap: 2,
            }}
        >
            <CircularProgress sx={{ color: "#0E725D" }} />
            <Typography variant="h6" color="text.secondary">
                {message}
            </Typography>
        </Box>
    );
}

export default Loader;
