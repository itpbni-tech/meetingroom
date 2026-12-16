import { Alert, Button, MenuItem, Paper, Stack, TextField, Typography, Box, Container, Grid, Card, CardContent, Fade, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import SearchBar from "../SearchHotelContext/SearchBar";
import React from "react";
import { keyframes } from '@mui/system';
import BookIcon from '@mui/icons-material/Book';
import StarIcon from '@mui/icons-material/Star';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import api from '../../features/interceptor';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';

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

const initialBookingForm = {
    roomId: '',
    bookedBy: '',
    purpose: '',
    attendeeCount: '',
    startTime: '',
    endTime: ''
};

export const WelcomePage = () => {
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
    const role = useSelector(state => state.auth.role);
    const [bookingsResponse, setBookingsResponse] = React.useState(null);
    const [bookingsError, setBookingsError] = React.useState('');
    const [isLoadingBookings, setIsLoadingBookings] = React.useState(true);
    const [rooms, setRooms] = React.useState([]);
    const [roomsError, setRoomsError] = React.useState('');
    const [isLoadingRooms, setIsLoadingRooms] = React.useState(true);
    const [bookingForm, setBookingForm] = React.useState(initialBookingForm);
    const [isSubmittingBooking, setIsSubmittingBooking] = React.useState(false);
    const [bookingMessage, setBookingMessage] = React.useState('');
    const [bookingIdReversal, setBookingIdReversal] = React.useState(null);
    const [bookingError, setBookingError] = React.useState('');

    const handleBookingFormChange = (event) => {
        setBookingForm({ ...bookingForm, [event.target.name]: event.target.value });
    };

    const handleBookingSubmit = async (event) => {
        event.preventDefault();
        setBookingMessage('');
        setBookingIdReversal(null);
        setBookingError('');

        const roomId = Number(bookingForm.roomId);
        const attendeeCount = Number(bookingForm.attendeeCount);
        if (!Number.isInteger(roomId) || roomId < 1 || !Number.isInteger(attendeeCount) || attendeeCount < 1) {
            setBookingError('Room ID dan jumlah peserta harus berupa bilangan bulat positif.');
            return;
        }
        if (new Date(bookingForm.startTime) >= new Date(bookingForm.endTime)) {
            setBookingError('Waktu selesai harus setelah waktu mulai.');
            return;
        }

        setIsSubmittingBooking(true);
        try {
            const response = await api.post('/bookings', {
                roomId,
                bookedBy: bookingForm.bookedBy.trim(),
                purpose: bookingForm.purpose.trim(),
                attendeeCount,
                startTime: bookingForm.startTime.length === 16
                    ? `${bookingForm.startTime}:00`
                    : bookingForm.startTime,
                endTime: bookingForm.endTime.length === 16
                    ? `${bookingForm.endTime}:00`
                    : bookingForm.endTime
            }, {
                withCredentials: false
            });
            setBookingMessage('Booking room berhasil dikirim.');
            setBookingIdReversal(response.data?.idReversal ?? null);
            setBookingForm(initialBookingForm);

            try {
                const response = await api.get('/bookings', { withCredentials: false });
                setBookingsResponse(response.data);
                setBookingsError('');
            } catch (error) {
                console.error('Booking submitted, but refreshing the booking list failed:', error);
                setBookingsError(error.message);
            }
        } catch (error) {
            console.error('Error submitting room booking:', error);
            setBookingError(error.response?.data?.message || error.message || 'Booking room gagal dikirim.');
        } finally {
            setIsSubmittingBooking(false);
        }
    };

    React.useEffect(() => {
        let isMounted = true;

        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings', {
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

        const fetchRooms = async () => {
            try {
                const response = await api.get('/rooms', {
                    withCredentials: false
                });
                if (!Array.isArray(response.data)) {
                    throw new Error('Unexpected rooms response format.');
                }
                if (isMounted) {
                    setRooms(response.data);
                }
            } catch (error) {
                console.error('Error fetching rooms:', error);
                if (isMounted) {
                    setRoomsError(error.response?.data?.message || error.message);
                }
            } finally {
                if (isMounted) {
                    setIsLoadingRooms(false);
                }
            }
        };

        fetchBookings();
        fetchRooms();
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
                    alignItems: 'flex-start',
                    minHeight: '85vh',
                    backgroundColor: 'grey.800',
                    color: '#fff',
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url("/meeting_room.jpeg")`,

                }}>
                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
                    <Stack spacing={4}
                        alignItems={'center'}
                        sx={{
                            position: 'relative',
                            animation: `${fadeInUp} 1s ease-out`,
                            px: { xs: 3, md: 6 },
                            pt: { xs: 2, md: 3 },
                            pb: { xs: 2, md: 3 },
                        }}>
                        <Typography variant="h5" color="inherit">
                            Book Your Meeting Rooms With EASY
                        </Typography>
                        {/* <Box>
                            <SearchBar />
                        </Box> */}
                    </Stack>
                    {isAuthenticated && role === 'manager' && (
                        <Paper
                            component="form"
                            onSubmit={handleBookingSubmit}
                            sx={{ width: '70%', justifySelf: 'center', p: 3, mb: 3, backgroundColor: 'grey.50' }}
                            elevation={3}
                        >
                            <Typography variant="h5" component="h3" sx={{ mb: 2 }}>
                                Book a meeting room
                            </Typography>
                            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                                <TextField
                                    select
                                    required
                                    label="Room ID"
                                    name="roomId"
                                    value={bookingForm.roomId}
                                    onChange={handleBookingFormChange}
                                    disabled={isLoadingRooms || Boolean(roomsError)}
                                    helperText={roomsError || (isLoadingRooms ? 'Loading rooms...' : 'Select room ID, name, and capacity')}
                                >
                                    {rooms.map((room) => (
                                        <MenuItem key={room.id} value={room.id}>
                                            {`${room.id} - ${room.name} (Capacity: ${room.capacity})`}
                                        </MenuItem>
                                    ))}
                                </TextField>
                                <TextField
                                    required
                                    label="Booked by"
                                    name="bookedBy"
                                    value={bookingForm.bookedBy}
                                    onChange={handleBookingFormChange}
                                />
                                <TextField
                                    required
                                    label="Purpose"
                                    name="purpose"
                                    value={bookingForm.purpose}
                                    onChange={handleBookingFormChange}
                                />
                                <TextField
                                    required
                                    type="number"
                                    label="Attendee count"
                                    name="attendeeCount"
                                    value={bookingForm.attendeeCount}
                                    onChange={handleBookingFormChange}
                                    inputProps={{ min: 1, step: 1 }}
                                />
                                <TextField
                                    required
                                    type="datetime-local"
                                    label="Start time"
                                    name="startTime"
                                    value={bookingForm.startTime}
                                    onChange={handleBookingFormChange}
                                    InputLabelProps={{ shrink: true }}
                                    inputProps={{ step: 1 }}
                                />
                                <TextField
                                    required
                                    type="datetime-local"
                                    label="End time"
                                    name="endTime"
                                    value={bookingForm.endTime}
                                    onChange={handleBookingFormChange}
                                    InputLabelProps={{ shrink: true }}
                                    inputProps={{ step: 1 }}
                                />
                                <Box sx={{ gridColumn: '1 / -1' }}>
                                    {bookingError && <Alert severity="error" sx={{ mb: 2 }}>{bookingError}</Alert>}
                                    {bookingMessage && (
                                        <Alert severity="success" sx={{ mb: 2 }}>
                                            {bookingMessage}
                                            {bookingIdReversal !== null && (
                                                <Typography component="div">
                                                    Kode Reversal: {bookingIdReversal}
                                                </Typography>
                                            )}
                                        </Alert>
                                    )}
                                    <Button type="submit" variant="contained" disabled={isSubmittingBooking}>
                                        {isSubmittingBooking ? 'Submitting...' : 'Submit booking'}
                                    </Button>
                                </Box>
                            </Box>
                        </Paper>
                    )}
                    <Paper sx={{
                        width: '70%', justifySelf: 'center', p: 3, textAlign: 'left', backgroundColor: 'grey.50',
                        animation: `${fadeInUp} 1s ease-out`
                    }}
                        elevation={3}>
                        {/* <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
                            <BookmarkIcon sx={{ mr: 2, color: 'red' }} />
                            <Typography variant="h5" component="h3">
                                List Room Meeting Booked Successfully
                            </Typography>
                        </Box> */}
                        <Typography variant="body1" sx={{ textAlign: 'left', mb: 3, color: 'text.secondary' }} gutterBottom >
                           <BookIcon sx={{ mr: 2, color: 'red'}} /> List Meeting Room Booked Successfully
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
                                    <Table size="small" sx={{ minWidth: 700 }}>
                                        <TableHead>
                                            <TableRow>
                                                {['ID', 'Room', 'Booked By', 'Start Time', 'End Time'].map((heading) => (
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
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.bookedBy ?? '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.startTime ? dayjs(booking.startTime).format('DD-MM-YY HH:mm') : '-'}</TableCell>
                                                    <TableCell sx={{ color: 'inherit', borderColor: 'grey.700' }}>{booking.endTime ? dayjs(booking.endTime).format('DD-MM-YY HH:mm') : '-'}</TableCell>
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