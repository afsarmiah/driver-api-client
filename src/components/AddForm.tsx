import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { TextFieldElement } from 'react-hook-form-mui';
import { Button, Container, Typography, CircularProgress } from '@mui/material';

import FormRow from './FormRow';

import {
  DriverFormSchema,
  type DriverFormInput,
  type DriverFormValues,
  type AddFormProps,
} from '../types/types';

const defaultValues: DriverFormInput = {
  firstname: '',
  lastname: '',
  age: '',
  email: '',
};

export default function AddForm({ submitHandler, isPending }: AddFormProps) {
  console.log('isPending', isPending);
  const {
    handleSubmit,
    reset,
    control,
    formState: { isValid, isDirty, isSubmitting },
  } = useForm<DriverFormInput, unknown, DriverFormValues>({
    resolver: zodResolver(DriverFormSchema),
    defaultValues,
    mode: 'onChange',
  });

  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h2" sx={{ fontWeight: 800, mb: 1 }}>
        Add Driver
      </Typography>
      <Typography sx={{ color: '#4b6159', mb: 3 }}>
        Fill in the details below to create a new user.
      </Typography>

      <form onSubmit={handleSubmit(submitHandler)} noValidate>
        <FormRow>
          <TextFieldElement
            name="firstname"
            label="First Name"
            required
            fullWidth
            control={control}
          />
        </FormRow>

        <FormRow>
          <TextFieldElement
            name="lastname"
            label="Last Name"
            required
            fullWidth
            control={control}
          />
        </FormRow>

        <FormRow>
          <TextFieldElement
            name="age"
            label="Age"
            required
            fullWidth
            control={control}
          />
        </FormRow>

        <FormRow>
          <TextFieldElement
            name="email"
            label="Email"
            required
            fullWidth
            control={control}
          />
        </FormRow>

        <FormRow>
          <Button
            type="button"
            variant="contained"
            disabled={!isDirty}
            onClick={() => reset()}
            sx={{
              fontWeight: 600,
              textTransform: 'none',
              color: 'error.main',
              bgcolor: 'primary.dangersoft',
              borderRadius: 2.5,
            }}
          >
            Reset
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!isDirty || !isValid || isSubmitting}
            startIcon={
              isPending ? <CircularProgress size={16} color="inherit" /> : null
            }
            sx={{
              fontWeight: 600,
              textTransform: 'none',
              color: 'primary.main',
              bgcolor: 'primary.mainsoft',
              borderRadius: 2.5,
            }}
          >
            {isPending ? 'Saving...' : 'Submit'}
          </Button>
        </FormRow>
      </form>
    </Container>
  );
}
