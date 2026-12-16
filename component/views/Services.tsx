// Services.tsx
import { FC } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { FaLaptopCode, FaGlobe, FaPhotoVideo } from "react-icons/fa";

const servicesSection = {
  Title: 'What we do',
  Description: 'From early ideas to finished experiences, we bring software, the web, and media together to make useful things.',
};

const serviceItems = [
  {
    title: "Apps & Software",
    description:
      "We shape and build applications and custom software—from early concepts and prototypes to digital products people can put to work.",
    icon: <FaLaptopCode />,
  },
  {
    title: "Websites & Digital Experiences",
    description:
      "We create websites and web experiences that communicate clearly, work across devices, and connect with the tools and content behind them.",
    icon: <FaGlobe />,
  },
  {
    title: "Audio & Video Media",
    description:
      "We produce audio and video to support digital products, tell stories, and make online experiences more engaging.",
    icon: <FaPhotoVideo />,
  },
];


const Services: FC = () => {
  return (
    <Box component="section" id="services" sx={{ py: 10, backgroundColor: "#f9f9f9" }}>
      <Container>
        <Box textAlign="center" mb={8}>
          <Typography variant="h2" component="h2" sx={{ textTransform: "uppercase", fontWeight: "bold", mb: 2 }}>
            {servicesSection.Title}
          </Typography>
          <Typography color="text.secondary" maxWidth="md" mx="auto">
            {servicesSection.Description}
          </Typography>
        </Box>

        <Grid container spacing={6} justifyContent="center">
          {serviceItems.map((service, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }} textAlign="center">
              <Box position="relative" display="inline-block" mb={2}>

                {/* Icon on top */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,                    
                    fontSize: "2.5rem",
                    height: "200%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: 'black'
                  }}
                >
                  {service.icon}
                </Box>
              </Box>
              <Typography variant="h2" sx={{ fontWeight: "bold", mt: 2, mb: 2, fontSize: '1.25rem' }}>
                {service.title}
              </Typography>
              <Typography variant="body1" color="textSecondary" textAlign={"left"}>
                {service.description}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Services;
