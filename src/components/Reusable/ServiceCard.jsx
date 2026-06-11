import Card from "./Card";
import { Typography, Box } from "@mui/material";

const iconMap = {
    videocam: "videocam",
    calendar_month: "calendar_month",
    monitor_heart: "monitor_heart",
    folder_shared: "folder_shared",
    smart_toy: "smart_toy",
};

function ServiceCard({ title, description, icon }) {
    return (
        <Card
            sx={{
                textAlign: "center",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
            }}
        >
            <Box
                component="span"
                className="material-symbols-outlined"
                sx={{
                    fontSize: 48,
                    color: "#0E725D",
                    mb: 2,
                }}
            >
                {iconMap[icon] || icon}
            </Box>
            <Typography variant="h5" fontWeight="bold" color="#0D2B4D" gutterBottom>
                {title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
                {description}
            </Typography>
        </Card>
    );
}

export default ServiceCard;
