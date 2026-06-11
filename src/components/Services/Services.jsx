import { Box, Grid } from "@mui/material";
import SectionHeader from "../Reusable/SectionHeader";
import ServiceCard from "../Reusable/ServiceCard";

function Services({ services }) {
    return (
        <Box id="services" sx={{ py: 10, px: { xs: 3, md: 12 }, backgroundColor: "#F5FFFC" }}>
            <SectionHeader title="Our Services" subtitle="Comprehensive healthcare solutions at your fingertips" />
            <Grid container spacing={4} justifyContent="center">
                {services?.map((service, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <ServiceCard
                            title={service.title}
                            description={service.description}
                            icon={service.icon}
                        />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default Services;
