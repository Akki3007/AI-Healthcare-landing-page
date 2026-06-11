import Card from "./Card";
import { Typography, Box, Rating } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

function TestimonialCard({ name, review, rating }) {
    return (
        <Card sx={{ position: "relative", pt: 5 }}>
            <FormatQuoteIcon
                sx={{
                    position: "absolute",
                    top: 12,
                    left: 16,
                    fontSize: 40,
                    color: "#0E725D",
                    opacity: 0.2,
                }}
            />
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2, fontStyle: "italic", flexGrow: 1 }}>
                &ldquo;{review}&rdquo;
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, justifyContent: "center" }}>
                <Rating value={rating} readOnly sx={{ color: "#0E725D" }} />
            </Box>
            <Typography variant="subtitle1" fontWeight="bold" color="#0D2B4D" textAlign="center" mt={1}>
                {name}
            </Typography>
        </Card>
    );
}

export default TestimonialCard;
