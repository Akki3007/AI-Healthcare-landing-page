import { Box, Paper, Typography } from "@mui/material";

function Statistics({ stats }) {
    return (
        <Box
            sx={{
                py: 8,
                px: { xs: 3, md: 12 },
                backgroundColor: "#EEF7F4",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 4,
                }}
            >
                {stats?.map((stat, index) => (
                    <Paper
                        key={index}
                        elevation={2}
                        sx={{
                            p: 4,
                            minWidth: 200,
                            textAlign: "center",
                            backgroundColor: "#fff",
                            borderRadius: 3,
                            flex: { xs: "1 1 150px", md: "1 1 200px" },
                        }}
                    >
                        <Typography
                            variant="h3"
                            fontWeight="bold"
                            color="#0D2B4D"
                        >
                            {stat.value}
                        </Typography>
                        <Typography variant="h6" color="#0E725D">
                            {stat.label}
                        </Typography>
                    </Paper>
                ))}
            </Box>
        </Box>
    );
}

export default Statistics;
