import { useParams } from 'react-router';
import { useNavigate } from 'react-router';

import UpdateForm from '../components/UpdateForm';
import { useUpdate } from '../tsq/mutations';
import { useDrivers } from '../tsq/queries';
import type { DriverFormValues, DriverInput } from '../types/types';

import { Alert } from '@mui/material';

export default function Update() {
  // const getDiffOfTwoObjects = (
  //   old: DriverFormInput,
  //   newer: DriverFormInput,
  // ) => {
  //   const diff = {};
  //   for (const [key, oldValue] of Object.entries(old)) {
  //     if (key in newer) {
  //       const newerValue = newer[key];
  //       if (oldValue !== newerValue) {
  //         diff[key] = newerValue;
  //       }
  //     }
  //   }

  //   console.log('diff', diff);
  //   return diff;
  // };

  function getChangedFields<T extends object>(
    original: T,
    updated: Partial<T>,
  ): Partial<T> {
    const changes: Partial<T> = {};

    for (const key of Object.keys(updated) as Array<keyof T>) {
      if (updated[key] !== original[key]) {
        changes[key] = updated[key];
      }
    }

    return changes;
  }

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

  // const submitHandler = (formData: DriverFormInput) => {
  //   console.log('formData', formData);
  //   console.log('driver', driver);
  //   const updates = getDiffOfTwoObjects(driver, formData);
  //   updateMutation.mutate(
  //     { id: driver._id, data: updates },
  //     { onSuccess: () => navigate('/') },
  //   );
  // };

  const submitHandler = (formData: DriverFormValues) => {
    const updates = getChangedFields<DriverInput>(driver, formData);
    // console.log('updates', updates);

    updateMutation.mutate(
      { id: driver._id, data: updates },
      { onSuccess: () => navigate('/') },
    );
  };

  return (
    <>
      {updateMutation.isError && (
        <Alert severity="error">{updateMutation.error.message}</Alert>
      )}

      <UpdateForm
        driver={driver}
        submitHandler={submitHandler}
        isPending={updateMutation.isPending}
      />
    </>
  );
}
