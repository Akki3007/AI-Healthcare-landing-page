import { Box, Typography, Grid, Link, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const socialIcons = {
    facebook: <FacebookIcon />,
    linkedin: <LinkedInIcon />,
    twitter: <TwitterIcon />,
    instagram: <InstagramIcon />,
};

function Footer({ data }) {
    return (
        <Box
            sx={{
                backgroundColor: "#0A1A2E",
                color: "#fff",
                py: 6,
                px: { xs: 3, md: 12 },
            }}
        >
            <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                        <LocalHospitalIcon sx={{ color: "#0E725D", fontSize: 36 }} />
                        <Typography variant="h5" fontWeight="bold" color="#0E725D">
                            {data?.companyName || "MediAI"}
                        </Typography>
                    </Box>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={2}>
                        {data?.description}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                        {data?.email}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                        {data?.phone}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                        {data?.address}
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Quick Links
                    </Typography>
                    {data?.quickLinks?.map((link, index) => (
                        <Link
                            key={index}
                            href={`#${link.toLowerCase()}`}
                            underline="none"
                            sx={{
                                display: "block",
                                color: "rgba(255,255,255,0.7)",
                                mb: 1,
                                "&:hover": { color: "#0E725D" },
                            }}
                        >
                            {link}
                        </Link>
                    ))}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Follow Us
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1 }}>
                        {data?.socialLinks &&
                            Object.entries(data.socialLinks).map(([platform, url]) => (
                                <IconButton
                                    key={platform}
                                    href={url}
                                    target="_blank"
                                    sx={{
                                        color: "#0E725D",
                                        "&:hover": { backgroundColor: "rgba(14,114,93,0.1)" },
                                    }}
                                >
                                    {socialIcons[platform]}
                                </IconButton>
                            ))}
                    </Box>
                </Grid>
            </Grid>
            <Typography
                variant="body2"
                textAlign="center"
                color="rgba(255,255,255,0.5)"
                mt={4}
                pt={3}
                sx={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
            >
                &copy; {new Date().getFullYear()} {data?.companyName || "AI Healthcare"}. All rights reserved.
            </Typography>
        </Box>
    );
}

export default Footer;
