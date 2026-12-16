import { FC } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const portfolioItems = [
  {
    title: "Apps & Software",
    subtitle: "Coming soon",
  },
  {
    title: "Websites",
    subtitle: "Coming soon",
  },
  {
    title: "Audio & Video",
    subtitle: "Coming soon",
  },
];

const Portfolio: FC = () => {
  return (
    <Box component="section" id="portfolio" sx={{ py: 10, backgroundColor: "#f5f5f5" }}>
      <Container>
        <Box textAlign="center" mb={8}>
          <Typography variant="h3" component="h2" sx={{ textTransform: "uppercase", fontWeight: "bold", mb: 2 }}>
            Portfolio
          </Typography>
          <Typography color="text.secondary" maxWidth="md" mx="auto">
            This space is reserved for apps, software, websites, and media projects. Check back as our portfolio grows.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {portfolioItems.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
              <Box
                sx={{
                  minHeight: 200,
                  height: "100%",
                  p: 4,
                  borderRadius: 1,
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "background.paper",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Typography variant="h5" component="h3" fontWeight="bold" mb={1}>
                  {item.title}
                </Typography>
                <Typography color="text.secondary">
                  {item.subtitle}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Portfolio;
