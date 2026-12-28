import { Alert } from '@mui/material';
import { useNavigate } from 'react-router';

import AddForm from '../components/AddForm';
import { useAdd } from '../tsq/mutations';

import type { DriverFormValues } from '../types/types';

export default function Add() {
  const navigate = useNavigate();
  const addMutation = useAdd();

  // console.log('addMutation', addMutation);

  const submitHandler = (data: DriverFormValues) => {
    addMutation.mutate(data, {
      onSuccess: () => navigate('/'),
    });
  };

  return (
    <>
      {addMutation.isError && (
        <Alert severity="error">{addMutation.error.message}</Alert>
      )}
      <AddForm
        submitHandler={submitHandler}
        isPending={addMutation.isPending}
      />
    </>
  );
}
