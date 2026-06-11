import { Box, Grid } from "@mui/material";
import SectionHeader from "../Reusable/SectionHeader";
import TestimonialCard from "../Reusable/TestimonialCard";

function Testimonials({ testimonials }) {
    return (
        <Box id="testimonials" sx={{ py: 10, px: { xs: 3, md: 12 }, backgroundColor: "#F5FFFC" }}>
            <SectionHeader title="What Our Patients Say" subtitle="Hear from people who trust AI Healthcare" />
            <Grid container spacing={4} alignItems="stretch" justifyContent="center">
                {testimonials?.map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: "flex" }}>
                        <TestimonialCard
                            name={item.name}
                            review={item.review}
                            rating={item.rating}
                        />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default Testimonials;
