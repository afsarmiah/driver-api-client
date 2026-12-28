import { useParams } from 'react-router';
import { useNavigate } from 'react-router';

import UpdateForm from '../components/UpdateForm';
import { useUpdate } from '../tsq/mutations';
import { useDrivers } from '../tsq/queries';
import type { DriverFormValues } from '../types/types';

import { Alert } from '@mui/material';

export default function Update() {
  const getDiffOfTwoObjects = (old, newer) => {
    const diff = {};
    for (const [key, oldValue] of Object.entries(old)) {
      if (key in newer) {
        const newerValue = newer[key];
        if (oldValue !== newerValue) {
          diff[key] = newerValue;
        }
      }
    }

    console.log('diff', diff);
    return diff;
  };

  const { id } = useParams();
  const { data } = useDrivers();
  const navigate = useNavigate();

  const updateMutation = useUpdate();
  if (!data) return null;

  const driver = data.find((driver) => {
    return id === driver._id;
  });

  if (!driver) {
    return <Alert severity="error">Driver not found.</Alert>;
  }

  const submitHandler = (formData: DriverFormValues) => {
    console.log('formData', formData);
    console.log('driver', driver);
    const updates = getDiffOfTwoObjects(driver, formData);
    updateMutation.mutate(
      { id: driver._id, data: updates },
      { onSuccess: () => navigate('/') },
  );
  };

  return (
    <UpdateForm
      driver={driver}
      submitHandler={submitHandler}
      isPending={updateMutation.isPending}
    />
  );
}
