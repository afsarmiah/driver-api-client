import { NavLink } from 'react-router';
import {
  AppBar,
  Avatar,
  Button,
  Container,
  Toolbar,
  Typography,
} from '@mui/material';

export default function Header() {
  return (
    <>
      <AppBar
        position="static"
        sx={{ backgroundColor: 'common.white', marginBlockEnd: 5 }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ gap: 1.5, py: 2 }} disableGutters>
            <Avatar
              variant="square"
              sx={{ borderRadius: 2.5, backgroundColor: 'primary.main' }}
            />
            <Typography
              variant="h5"
              component={NavLink}
              to={'/'}
              sx={{
                flexGrow: 1,
                color: 'common.black',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Drivers App
            </Typography>
            <Button
              component={NavLink}
              to={'/add'}
              sx={{
                fontWeight: '600',
                borderRadius: 2.5,
                textTransform: 'none',
                py: 1,

                border: '1.5px solid transparent',
              }}
              variant="contained"
              color="primary"
            >
              Add Driver
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
