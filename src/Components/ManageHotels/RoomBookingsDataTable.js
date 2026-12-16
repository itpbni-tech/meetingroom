import React from 'react';
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    TextField,
    Typography
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import api from '../../features/interceptor';

function RoomBookingsDataTable() {
    const [bookings, setBookings] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState('');
    const [actionError, setActionError] = React.useState('');
    const [isDeleting, setIsDeleting] = React.useState(false);
    const [selectedBooking, setSelectedBooking] = React.useState(null);
    const [reversalId, setReversalId] = React.useState('');

    const openDeleteDialog = (booking) => {
        setSelectedBooking(booking);
        setReversalId('');
        setActionError('');
    };

    const closeDeleteDialog = () => {
        if (isDeleting) return;
        setSelectedBooking(null);
        setReversalId('');
        setActionError('');
    };

    const handleDelete = async () => {
        const idReversal = reversalId.trim();
        if (!selectedBooking || !idReversal) {
            setActionError('Enter the reversal ID to delete this booking.');
            return;
        }

        setIsDeleting(true);
        try {
            await api.delete(`/bookings/${encodeURIComponent(selectedBooking.id)}`, {
                params: { idReversal },
                withCredentials: false
            });
            setBookings((currentBookings) => currentBookings.filter((item) => item.id !== selectedBooking.id));
            setSelectedBooking(null);
            setReversalId('');
        } catch (requestError) {
            console.error('Error deleting room booking:', requestError);
            setActionError(requestError.response?.data?.message || requestError.message);
        } finally {
            setIsDeleting(false);
        }
    };

    React.useEffect(() => {
        let isMounted = true;

        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings', { withCredentials: false });
                if (!Array.isArray(response.data)) {
                    throw new Error('Unexpected bookings response format.');
                }
                if (isMounted) {
                    setBookings(response.data);
                }
            } catch (requestError) {
                console.error('Error fetching room bookings:', requestError);
                if (isMounted) {
                    setError(requestError.response?.data?.message || requestError.message);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchBookings();
        return () => {
            isMounted = false;
        };
    }, []);

    const columns = [
        { field: 'id', headerName: 'Booking ID', minWidth: 50, flex: 1 },
        // { field: 'idReversal', headerName: 'Reversal ID', minWidth: 150, flex: 1 },
        {
            field: 'roomName',
            headerName: 'Room',
            minWidth: 140,
            flex: 1,
            valueGetter: (value, row) => row.room?.name ?? '-'
        },
        { field: 'bookedBy', headerName: 'Booked By', minWidth: 140, flex: 1 },
        { field: 'purpose', headerName: 'Purpose', minWidth: 160, flex: 1 },
        { field: 'attendeeCount', headerName: 'Attendees', minWidth: 110 },
        {
            field: 'startTime',
            headerName: 'Start Time',
            minWidth: 170,
            flex: 1,
            valueGetter: (value, row) => row.startTime && dayjs(row.startTime).isValid()
                ? dayjs(row.startTime).format('DD-MM-YYYY HH:mm')
                : '-'
        },
        {
            field: 'endTime',
            headerName: 'End Time',
            minWidth: 170,
            flex: 1,
            valueGetter: (value, row) => row.endTime && dayjs(row.endTime).isValid()
                ? dayjs(row.endTime).format('DD-MM-YYYY HH:mm')
                : '-'
        },
        {
            field: 'actions',
            headerName: 'Actions',
            sortable: false,
            filterable: false,
            minWidth: 110,
            renderCell: ({ row }) => (
                <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    disabled={isDeleting}
                    onClick={() => openDeleteDialog(row)}
                >
                    Delete
                </Button>
            )
        }
    ];

    return (
        <Box sx={{ mt: 4 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
                Room Bookings
            </Typography>
            {error ? (
                <Alert severity="error">Unable to load bookings: {error}</Alert>
            ) : isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                    <CircularProgress size={28} />
                </Box>
            ) : (
                <React.Fragment>
                    {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}
                    <DataGrid
                        rows={bookings}
                        columns={columns}
                        autoHeight
                        initialState={{
                            pagination: {
                                paginationModel: { pageSize: 10 }
                            }
                        }}
                        pageSizeOptions={[10]}
                        getRowId={(row) => row.id}
                        disableRowSelectionOnClick
                    />
                </React.Fragment>
            )}
            <Dialog open={Boolean(selectedBooking)} onClose={closeDeleteDialog} fullWidth maxWidth="xs">
                <DialogTitle>Delete booking</DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{ mb: 2 }}>
                        Enter the reversal code for booking {selectedBooking?.id}.
                    </DialogContentText>
                    <TextField
                        autoFocus
                        required
                        fullWidth
                        label="Kode Reversal"
                        value={reversalId}
                        onChange={(event) => {
                            setReversalId(event.target.value);
                            setActionError('');
                        }}
                        disabled={isDeleting}
                        error={Boolean(actionError)}
                    />
                    {actionError && <Alert severity="error" sx={{ mt: 2 }}>{actionError}</Alert>}
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeDeleteDialog} disabled={isDeleting}>
                        Cancel
                    </Button>
                    <Button onClick={handleDelete} color="error" disabled={isDeleting}>
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default RoomBookingsDataTable;
