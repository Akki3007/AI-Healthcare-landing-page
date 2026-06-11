import { Box, Typography } from "@mui/material";
import SectionHeader from "../Reusable/SectionHeader";

function About({ data }) {
    return (
        <Box id="about" sx={{ py: 10, px: { xs: 3, md: 12 }, backgroundColor: "#fff" }}>
            <SectionHeader title={data?.heading || "About Us"} />
            <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                    maxWidth: 800,
                    mx: "auto",
                    textAlign: "center",
                    fontSize: "1.1rem",
                    lineHeight: 1.8,
                }}
            >
                {data?.description}
            </Typography>
        </Box>
    );
}

export default About;
