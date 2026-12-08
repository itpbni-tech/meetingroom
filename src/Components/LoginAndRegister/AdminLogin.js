import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Container, Paper, TextField, Typography } from '@mui/material';
import { login } from '../../features/authSlice';
import { adminLogin } from '../../helpers/authentication';

function AdminLogin() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage('');
        setIsSubmitting(true);

        try {
            const response = await adminLogin(username.trim(), password);
            const roles = response?.roles;
            const hasAdminRole = Array.isArray(roles) && roles.some(role =>
                ['ROLE_ADMIN', 'ROLE_GA2'].includes(role)
            );
            const hasBookingRole = Array.isArray(roles) && roles.some(role =>
                ['ROLE_MANAGER', 'ROLE_GA1'].includes(role)
            );

            if (!response?.username || !response.token || (!hasAdminRole && !hasBookingRole)) {
                setErrorMessage('Login admin gagal. Periksa username dan password Anda.');
                return;
            }

            dispatch(login({
                username: response.username,
                sessionKey: response.username,
                role: hasAdminRole ? 'admin' : 'manager',
                token: response.token
            }));
            navigate(hasAdminRole ? '/Dashboard' : '/', { replace: true });
        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'Tidak dapat login. Periksa username dan password Anda.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container maxWidth="xs" sx={{ py: 8 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography component="h1" variant="h5" textAlign="center" gutterBottom>
                    Admin Login
                </Typography>
                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        autoFocus
                        required
                        fullWidth
                        margin="normal"
                        id="username"
                        label="Username"
                        name="username"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                    <TextField
                        required
                        fullWidth
                        margin="normal"
                        id="password"
                        label="Password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                    {errorMessage && <Alert severity="error" sx={{ mt: 2 }}>{errorMessage}</Alert>}
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        disabled={isSubmitting || !username.trim() || !password}
                    >
                        {isSubmitting ? 'Signing in...' : 'Login'}
                    </Button>
                    <Button component={Link} to="/" fullWidth sx={{ mt: 1 }}>
                        Back to home
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}

export default AdminLogin;
