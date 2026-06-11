import { useState } from "react";
import {
    Box,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SectionHeader from "../Reusable/SectionHeader";

function FAQ({ faqs }) {
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (_, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <Box id="faq" sx={{ py: 10, px: { xs: 3, md: 12 }, backgroundColor: "#fff" }}>
            <SectionHeader title="Frequently Asked Questions" subtitle="Find answers to common questions" />
            <Box sx={{ maxWidth: 800, mx: "auto" }}>
                {faqs?.map((faq, index) => (
                    <Accordion
                        key={index}
                        expanded={expanded === index}
                        onChange={handleChange(index)}
                        sx={{
                            mb: 1,
                            borderRadius: "8px !important",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                            "&:before": { display: "none" },
                        }}
                    >
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Typography fontWeight={500} color="#0D2B4D">
                                {faq.question}
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Typography color="text.secondary">
                                {faq.answer}
                            </Typography>
                        </AccordionDetails>
                    </Accordion>
                ))}
            </Box>
        </Box>
    );
}

export default FAQ;
