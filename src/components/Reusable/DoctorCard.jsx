import Card from "./Card";
import { Typography, Chip, Avatar } from "@mui/material";

function DoctorCard({ name, specialization, experience, availability, image }) {
    return (
        <Card sx={{ textAlign: "center" }}>
            <Avatar
                src={image}
                alt={name}
                sx={{ width: 100, height: 100, mx: "auto", mb: 2, border: "3px solid #0E725D" }}
            />
            <Typography variant="h6" fontWeight="bold" color="#0D2B4D">
                {name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }} mt={0.5}>
                {specialization} &bull; {experience}
            </Typography>
            <Chip
                label={availability}
                color={availability === "Available" ? "success" : "default"}
                size="small"
                sx={{ mt: 1.5, fontWeight: 500 }}
            />
        </Card>
    );
}

export default DoctorCard;
