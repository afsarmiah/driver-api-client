import { useNavigate } from 'react-router';
import { Alert } from '@mui/material';

import AddForm from '../components/AddForm';
import { useAdd } from '../tsq/mutations';

import type { DriverFormValues } from '../types/types';

export default function Add() {
  const navigate = useNavigate();
  const addMutation = useAdd();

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
