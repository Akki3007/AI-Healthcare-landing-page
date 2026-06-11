import { Button as MuiButton } from "@mui/material";

function Button({ children, variant = "contained", onClick, sx, ...props }) {
    return (
        <MuiButton
            variant={variant}
            onClick={onClick}
            sx={{
                textTransform: "none",
                fontWeight: "bold",
                px: 4,
                py: 1.2,
                borderRadius: "10px",
                ...sx,
            }}
            {...props}
        >
            {children}
        </MuiButton>
    );
}

export default Button;
