import { createBrowserRouter, RouterProvider } from 'react-router';

import { ThemeProvider, CssBaseline } from '@mui/material';

import '@fontsource/plus-jakarta-sans';
import theme from './theme';

import Home from './pages/Home';
import Add from './pages/Add';
import Update from './pages/Update';
import NotFound from './pages/NotFound';
import Layout from './components/Layout';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'add',
        Component: Add,
      },
      {
        path: 'update/:id',
        Component: Update,
      },
  
    ],
    
  },
      {
        path: '*',
        Component: NotFound,
      },
]);

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </>
  );
}

export default App;
