import { Box } from "@mui/material";
import SectionHeader from "../Reusable/SectionHeader";
import DoctorCard from "../Reusable/DoctorCard";

function Doctors({ doctors }) {
    return (
        <Box id="doctors" sx={{ py: 10, px: { xs: 3, md: 12 }, backgroundColor: "#fff" }}>
            <SectionHeader title="Featured Doctors" subtitle="Meet our experienced medical professionals" />
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-evenly",
                    gap: { xs: 4, md: 8 },
                    flexWrap: "wrap",
                }}
            >
                {doctors?.map((doctor, index) => (
                    <Box key={index} sx={{ flex: { xs: "1 1 100%", md: "0 1 280px" }, maxWidth: 320 }}>
                        <DoctorCard
                            name={doctor.name}
                            specialization={doctor.specialization}
                            experience={doctor.experience}
                            availability={doctor.availability}
                            image={doctor.image}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default Doctors;
