import { useState } from "react";
import {
    Box,
    Grid,
    MenuItem,
    Paper,
    Radio,
    RadioGroup,
    FormControlLabel,
    TextField,
    Typography,
    Alert,
} from "@mui/material";
import Button from "../Reusable/Button";
import { submitContactForm } from "../../Services/apiService";

function ContactForm() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        department: "",
        contactMethod: "Email",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const validateForm = () => {
        let newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone Number is required";
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Enter valid 10 digit phone number";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess("");

        if (!validateForm()) return;

        try {
            setLoading(true);
            await submitContactForm(formData);
            setSuccess("Contact Form Submitted Successfully");

            setFormData({
                fullName: "",
                email: "",
                phone: "",
                subject: "",
                department: "",
                contactMethod: "Email",
                message: "",
            });
            setErrors({});
        } catch {
            setErrors({ submit: "Submission failed. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            id="contact"
            sx={{
                py: 10,
                px: 3,
                backgroundColor: "#EEF7F4",
                minHeight: "100vh",
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    maxWidth: 1300,
                    mx: "auto",
                    p: { xs: 3, md: 6 },
                    borderRadius: 3,
                    backgroundColor: "#fff",
                }}
            >
                <Typography
                    variant="h2"
                    sx={{
                        textAlign: "center",
                        fontWeight: 500,
                        color: "#222",
                        mb: 6,
                        fontSize: { xs: "2rem", md: "3rem" },
                    }}
                >
                    Contact Us
                </Typography>

                {success && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                        {success}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label={formData.fullName ? "Full Name" : "Full Name *"}
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                error={!!errors.fullName}
                                helperText={errors.fullName}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label={formData.email ? "Email Address" : "Email Address *"}
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                helperText={errors.email}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label={formData.phone ? "Phone Number" : "Phone Number *"}
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                error={!!errors.phone}
                                helperText={errors.phone}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                label="Subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                select
                                fullWidth
                                label="Department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                            >
                                <MenuItem value="">Select Department</MenuItem>
                                <MenuItem value="General Inquiry">General Inquiry</MenuItem>
                                <MenuItem value="Appointment Booking">Appointment Booking</MenuItem>
                                <MenuItem value="Telemedicine Support">Telemedicine Support</MenuItem>
                                <MenuItem value="Billing & Payments">Billing & Payments</MenuItem>
                                <MenuItem value="Technical Support">Technical Support</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Typography sx={{ fontSize: "18px", color: "#555", mb: 1 }}>
                                Preferred Contact Method
                            </Typography>
                            <RadioGroup
                                row
                                name="contactMethod"
                                value={formData.contactMethod}
                                onChange={handleChange}
                            >
                                <FormControlLabel
                                    value="Email"
                                    control={<Radio color="success" />}
                                    label="Email"
                                />
                                <FormControlLabel
                                    value="Phone"
                                    control={<Radio color="success" />}
                                    label="Phone"
                                />
                            </RadioGroup>
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={6}
                                label={formData.message ? "Message" : "Message *"}
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                error={!!errors.message}
                                helperText={errors.message}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Button
                                type="submit"
                                disabled={loading}
                                sx={{
                                    backgroundColor: "#0E725D",
                                    px: 5,
                                    py: 1.5,
                                    "&:hover": { backgroundColor: "#0A5B49" },
                                }}
                            >
                                {loading ? "Submitting..." : "Submit"}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
}

export default ContactForm;