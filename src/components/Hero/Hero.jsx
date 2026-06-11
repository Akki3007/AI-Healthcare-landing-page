import { Box, Typography } from "@mui/material";
import Button from "../Reusable/Button";

const HERO_IMAGE_FALLBACK =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=3840&q=80";

function Hero({ heroData }) {
  const imageUrl = heroData?.image || HERO_IMAGE_FALLBACK;

  return (
    <Box
      id="hero"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        px: { xs: 3, md: 8 },
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(160deg,#EAF8F6 0%,#D4F0EC 50%,#FFFFFF 100%)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: { xs: 4, md: 6 },
          width: "100%",
          maxWidth: 1400,
          mx: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box sx={{ flex: "1 1 55%", textAlign: { xs: "center", md: "left" } }}>
          {heroData?.overline && (
            <Typography
              variant="overline"
              sx={{
                color: "#0E725D",
                fontSize: "0.9rem",
                letterSpacing: 3,
                fontWeight: 600,
                mb: 2,
                display: "block",
              }}
            >
              {heroData.overline}
            </Typography>
          )}

          <Typography
            variant="h1"
            fontWeight={800}
            color="#0D2B4D"
            sx={{
              fontSize: { xs: "2.5rem", md: "4rem" },
              lineHeight: 1.15,
              mb: 3,
            }}
          >
            {heroData?.title || "Smarter Healthcare"}
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{
              lineHeight: 1.8,
              fontSize: { xs: "1rem", md: "1.2rem" },
              maxWidth: 600,
              mb: 5,
            }}
          >
            {heroData?.subtitle || "Powered by AI"}
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: { xs: "center", md: "flex-start" },
              flexWrap: "wrap",
            }}
          >
            <Button
              sx={{
                backgroundColor: "#0E725D",
                px: 6,
                py: 1.5,
                fontSize: "1.05rem",
                borderRadius: "50px",
                "&:hover": { backgroundColor: "#0A5B49" },
              }}
            >
              {heroData?.buttonText || "Get Started"}
            </Button>
            {heroData?.secondaryButtonText && (
              <Button
                variant="outlined"
                sx={{
                  color: "#0E725D",
                  borderColor: "#0E725D",
                  px: 6,
                  py: 1.5,
                  fontSize: "1.05rem",
                  borderRadius: "50px",
                  "&:hover": {
                    borderColor: "#0A5B49",
                    color: "#0A5B49",
                    backgroundColor: "rgba(14,114,93,0.04)",
                  },
                }}
              >
                {heroData.secondaryButtonText}
              </Button>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            flex: "1 1 45%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={imageUrl}
            alt="AI Healthcare Doctor"
            sx={{
              width: "100%",
              maxWidth: 400,
              height: "auto",
              borderRadius: "24px",
              boxShadow: "0 20px 60px rgba(14,114,93,0.25)",
              objectFit: "cover",
              aspectRatio: "4/5",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Hero;
