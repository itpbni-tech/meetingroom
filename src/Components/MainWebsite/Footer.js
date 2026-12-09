import { Box, Container, Grid, Typography, IconButton } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';

export default function Footer() {

    return (
        <Box component="footer" sx={{
            width: '100%',
            bgcolor: 'grey.900', color: 'grey.50', height: '20%',
            mt: 'auto', bottom: 0
        }}>
            <Container maxWidth="lg" sx={{ p: 4 }}>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <Typography variant="h5" gutterBottom>
                            Nusantara Group
                        </Typography>
                        <Typography color='grey.500' variant="subtitle1" sx={{ mb: 2 }}>
                            Together we Grow, Together we Build, Together we Achieve. Nusantara Group is a leading company in Indonesia that focuses on innovation and excellence in automotive sectors.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <IconButton
                            component="a"
                            href="http://www.nusantara-group.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            size="large"
                            sx={{ color: 'grey.50' }}
                          >
                            <PublicIcon />
                          </IconButton>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }} >
                        <Typography variant="subtitle1" gutterBottom fontWeight="bold" color="grey.500">
                            Support
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0 }}>
                            {['Help Centre', 'Careers'].map((item, index) =>
                            (
                                <Box component="li" key={item} mb={1}>
                                    <Typography component="a" href="#" sx={{ textDecoration: 'none', color: 'grey.50', }}>
                                        {item}
                                    </Typography>
                                </Box>
                            ))
                            }
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }} >
                        <Typography variant="subtitle1" gutterBottom fontWeight="bold" color="grey.500">
                            Terms and settings
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0 }}>
                            {['Privacy & cookies', 'Terms & conditions', 'Partner dispute'].map((item, index) =>
                            (
                                <Box component="li" key={item} mb={1}>
                                    <Typography component="a" href="#" sx={{ textDecoration: 'none', color: 'grey.50', }}>
                                        {item}
                                    </Typography>
                                </Box>
                            ))
                            }
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 6, md: 3 }} >
                        <Typography variant="subtitle1" gutterBottom fontWeight="bold" color="grey.500">
                            About
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0 }}>
                            {['About Us', 'Contact us'].map((item, index) =>
                            (
                                <Box component="li" key={item} mb={1}>
                                    <Typography component="a" href="#" sx={{ textDecoration: 'none', color: 'grey.50', }}>
                                        {item}
                                    </Typography>
                                </Box>
                            ))
                            }
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box >
    );
}