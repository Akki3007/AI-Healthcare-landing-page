import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    useMediaQuery,
    useTheme,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { useState } from "react";

function Header({ headerData }) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [drawerOpen, setDrawerOpen] = useState(false);

    const menuItems = headerData?.menuItems || [
        { label: "Home", path: "#hero" },
        { label: "About", path: "#about" },
        { label: "Services", path: "#services" },
        { label: "Doctors", path: "#doctors" },
        { label: "Testimonials", path: "#testimonials" },
        { label: "FAQ", path: "#faq" },
        { label: "Contact", path: "#contact" },
    ];

    const handleScroll = (path) => {
        setDrawerOpen(false);
        const id = path.replace("#", "");
        if (id === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const navItems = menuItems.map((item) => (
        <Button
            key={item.label}
            color="inherit"
            onClick={() => handleScroll(item.path)}
            sx={{
                textTransform: "none",
                fontWeight: 500,
                "&:hover": { color: "#0E725D" },
            }}
        >
            {item.label}
        </Button>
    ));

    return (
        <AppBar
            position="sticky"
            sx={{
                backgroundColor: "#ffffff",
                color: "#000",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
        >
            <Toolbar
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    px: { xs: 2, md: 4 },
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <LocalHospitalIcon sx={{ fontSize: 45, color: "#0E725D" }} />
                    <Typography variant="h5" sx={{ color: "#0E725D", fontWeight: "bold" }}>
                        {headerData?.logo || "MediAI"}
                    </Typography>
                </Box>

                {isMobile ? (
                    <>
                        <IconButton onClick={() => setDrawerOpen(true)}>
                            <MenuIcon />
                        </IconButton>
                        <Drawer
                            anchor="right"
                            open={drawerOpen}
                            onClose={() => setDrawerOpen(false)}
                        >
                            <List sx={{ width: 250, pt: 2 }}>
                                {menuItems.map((item) => (
                                    <ListItem key={item.label} disablePadding>
                                        <ListItemButton onClick={() => handleScroll(item.path)}>
                                            {item.label}
                                        </ListItemButton>
                                    </ListItem>
                                ))}
                            </List>
                        </Drawer>
                    </>
                ) : (
                    <Box sx={{ display: "flex", gap: 1 }}>
                        {navItems}
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: "#0E725D",
                                borderRadius: "12px",
                                px: 3,
                                py: 1.2,
                                textTransform: "none",
                                fontWeight: "bold",
                                boxShadow: "0 4px 12px rgba(14,114,93,0.3)",
                                "&:hover": { backgroundColor: "#0A5B49" },
                                ml: 2,
                            }}
                        >
                            {headerData?.ctaButtonText || "Book Appointment"}
                        </Button>
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
}

export default Header;