import { FC } from 'react';
import { Box, Avatar, Container, Typography, Grid } from '@mui/material';


const aboutSection = {
  Title: 'About',
  Description:
    "Busymakingmedia brings together application development, software, websites, and audio/video media to make useful digital experiences.",
  CallToAction: "Have an idea? Let's make something useful.",
};

const timelineData = [
  {
    date: '2009–2025',
    title: 'Experience Across Media & Software',
    description:
      'The experience behind Busymakingmedia spans more than 15 years of audiovisual and software development work: producing hundreds of training products, managing studio operations, and finding cost-effective ways to deliver media. That blend of creative production and technical problem-solving is the foundation of our mission.',
    image: '/img/backdropshot.jpg',
  },
  {
    date: 'July 2025',
    title: 'Busymakingmedia LLC Founded',
    description:
      'Busymakingmedia was founded to bring that creative and technical experience together—building digital products and pairing them with the audio and video that make them useful, clear, and engaging.',
    image: '/img/bmblogo.svg',
    inverted: true,
  },
  {
    date: '2026 and Beyond',
    title: 'Making Ideas Useful',
    description:
      'Our mission is to turn ideas into useful digital experiences: applications, software, and websites supported by thoughtful media. We bring these capabilities together to help people communicate, create, and get things done online.',
    image: '/img/up.svg',
  },
];

const About: FC = () => {

  return (
    <Box component="section" id="about" py={10}>
      <Container>
        <Box textAlign="center" mb={6}>
          <Typography variant="h4" fontWeight="bold" textTransform="uppercase">
            {aboutSection.Title}
          </Typography>
          <Typography color="text.secondary" maxWidth="md" mx="auto" mt={2}>
            {aboutSection.Description}
          </Typography>
        </Box>

        {timelineData.map((item, index) => (
          <Grid
            container
            spacing={4}
            direction={item.inverted ? 'row-reverse' : 'row'}
            alignItems="center"
            key={index}
            mb={6}
          >
            <Grid size={{ xs: 12, md: 2 }}>
              <Avatar
                alt={item.title}
                src={item.image}
                sx={{
                  width: 160,
                  height: 160,
                  margin: '0 auto',
                  border: `4px solid`,
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 10 }}>
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  {item.date}
                </Typography>
                <Typography gutterBottom>
                  {item.title}
                </Typography>
                <Typography color="text.secondary">
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        ))}

        {/* Final call to action */}
        <Box textAlign="center" mt={10}>
          <Typography variant="h4" fontWeight="bold" whiteSpace="pre-line">
            {aboutSection.CallToAction}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
