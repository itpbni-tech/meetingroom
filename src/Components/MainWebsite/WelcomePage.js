import { Paper, Stack, Typography, Box, Container, Grid, Card, CardContent, Fade, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import SearchBar from "../SearchHotelContext/SearchBar";
import React from "react";
import { keyframes } from '@mui/system';
import SecurityIcon from '@mui/icons-material/Security';
import StarIcon from '@mui/icons-material/Star';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import api from '../../features/interceptor';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

export const WelcomePage = () => {
    const [bookingsResponse, setBookingsResponse] = React.useState(null);
    const [bookingsError, setBookingsError] = React.useState('');
    const [isLoadingBookings, setIsLoadingBookings] = React.useState(true);

    React.useEffect(() => {
        let isMounted = true;

        const fetchBookings = async () => {
            try {
                const response = await api.get('http://localhost:8540/api/v1/bookings', {
                    withCredentials: false
                });
                if (isMounted) {
                    setBookingsResponse(response.data);
                }
            } catch (error) {
                console.error('Error fetching bookings:', error);
                if (isMounted) {
                    setBookingsError(error.message);
                }
            } finally {
                if (isMounted) {
                    setIsLoadingBookings(false);
                }
            }
        };

        fetchBookings();
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <React.Fragment>
            <Box
                component="main"
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: '85vh',
                    backgroundColor: 'grey.800',
                    color: '#fff',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url("/meeting_room.jfif")`,

                }}>
                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
                    <Stack spacing={4}
                        alignItems={'center'}
                        sx={{
                            position: 'relative',
                            animation: `${fadeInUp} 1s ease-out`,
                            p: { xs: 3, md: 6 }
                        }}>
                        {/* <Box sx={{
                            animation: `${float} 3s ease-in-out infinite`,
                            mb: 2
                        }}>
                            <Box
                                component="img"
                                src="/ng.png"
                                alt="Hotel"
                                sx={{
                                    width: 60,
                                    height: 60,
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                                }}
                            />
                        </Box> */}
                        {/* <Typography component="h1" variant="h3" color="inherit"
                            sx={{
                                fontWeight: 'medium'
                            }}
                            gutterBottom>
                            Internal Meeting Room Booking
                        </Typography> */}
                        <Typography variant="h5" color="inherit">
                            Book your internal meeting rooms with ease
                        </Typography>
                        {/* <Box>
                            <SearchBar />
                        </Box> */}
                    </Stack>
                    <Paper sx={{
                        width: '70%', justifySelf: 'center', p: 3, textAlign: 'left', backgroundColor: 'grey.50',
                        animation: `${fadeInUp} 1s ease-out`
                    }}
                        elevation={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
                            <SecurityIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Typography variant="h5" component="h3">
                                List Room Meeting Booked Successfully
                            </Typography>
                        </Box>
                        <Typography variant="body1" sx={{ textAlign: 'center', mb: 3, color: 'text.secondary' }} gutterBottom >
                            Meeting rooms that have been booked
                        </Typography>
                        <Paper
                            sx={{
                                backgroundColor: 'grey.900',
                                color: 'white',
                                p: 3,
                                borderRadius: 2,
                                fontFamily: 'monospace',
                                fontSize: '0.875rem',
                                overflow: 'auto'
                            }}
                        >
                            {isLoadingBookings ? (
                                <Typography>Loading bookings...</Typography>
                            ) : bookingsError ? (
                                <Typography>Unable to load bookings: {bookingsError}</Typography>
                            ) : !Array.isArray(bookingsResponse) ? (
                                <Typography>Unexpected bookings response format.</Typography>
                            ) : bookingsResponse.length === 0 ? (
                                <Typography>No bookings found.</Typography>
                            ) : (
                                <TableContainer sx={{ overflowX: 'auto' }}>
                                    <Table size="small" sx={{ minWidth: 900 }}>
                                        <TableHead>
                                            <TableRow>
                                                {['ID', 'Room', 'Capacity', 'Booked By', 'Purpose', 'Attendees', 'Start Time', 'End Time'].map((heading) => (
                                                    <TableCell key={heading} sx={{ color: 'inherit', fontWeight: 'bold', borderColor: 'grey.700' }}>
                                                        {heading}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {bookingsResponse.map((booking) => (
                                                <TableRow key={booking.id}>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.id}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.room?.name ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.room?.capacity ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.bookedBy ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.purpose ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.attendeeCount ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.startTime ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.endTime ?? '-'}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </Paper>
                    </Paper>
                </Container>
            </Box>
        </React.Fragment >);
};