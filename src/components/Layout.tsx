import { Outlet } from 'react-router';
import { Container } from '@mui/material';

import Header from './Header';

export default function Layout() {
  return (
    <>
      <header>
        <Header />
      </header>
      <main style={{ minBlockSize: '100dvh' }}>
        <Container maxWidth="lg">
          <Outlet />
        </Container>
      </main>
    </>
  );
}
