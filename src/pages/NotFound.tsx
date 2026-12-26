import { useNavigate } from 'react-router';
import { Alert, Typography, Button, Container, Stack } from '@mui/material';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="md" sx={{ mt: 4}} >
      <Alert
        severity="error"
        sx={{
          display: 'block',
          textAlign: 'center',
          p: 4,
          
        }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontWeight: 'bold',
            fontSize: { xs: '4rem', sm: '4rem' },
            mb: 1,
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 'bold' }}
        >
          Page Not Found
        </Typography>

        <Typography sx={{ mb: 4 }}>
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </Typography>

        <Stack
          direction={{ xs: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'center' }}
        >
          <Button
            variant="contained"
            color="error"
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>

          <Button variant="contained" onClick={() => navigate('/')}>
            Go to Home Page
          </Button>
        </Stack>
      </Alert>
    </Container>
  );
}
