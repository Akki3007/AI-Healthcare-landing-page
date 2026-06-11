import { Paper } from "@mui/material";

function Card({ children, sx, ...props }) {
    return (
        <Paper
            elevation={3}
            sx={{
                p: 3,
                borderRadius: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
                ...sx,
            }}
            {...props}
        >
            {children}
        </Paper>
    );
}

export default Card;
