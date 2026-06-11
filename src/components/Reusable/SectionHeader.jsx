import { Box, Typography } from "@mui/material";

function SectionHeader({ title, subtitle, align = "center" }) {
    return (
        <Box sx={{ textAlign: align, mb: 6 }}>
            <Typography
                variant="h3"
                fontWeight="bold"
                color="#0D2B4D"
                gutterBottom
            >
                {title}
            </Typography>
            {subtitle && (
                <Typography variant="h6" color="text.secondary" maxWidth="600px" mx={align === "center" ? "auto" : 0}>
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
}

export default SectionHeader;
