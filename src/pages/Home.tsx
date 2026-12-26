import { Box, Typography, Alert, CircularProgress } from '@mui/material';

import { useDrivers } from '../tsq/queries';
import { useDelete } from '../tsq/mutations';

import UserList from '../components/UserList';

export default function Home() {
  const { data, isPending, isError, error } = useDrivers();
    const deleteMutation = useDelete();

  console.log('data', data);

  console.log('deleteMutation',deleteMutation)

  const deleteHandler = (id:string) => {
    deleteMutation.mutate(id)
  };

  if (isPending) {
    return (
      <>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CircularProgress aria-label="Loading…" />
          <Typography>Loading...</Typography>
        </Box>
      </>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        <Typography>{error.message}</Typography>
      </Alert>
    );
  }

  return <UserList drivers={data} deleteHandler={deleteHandler} />;
}
