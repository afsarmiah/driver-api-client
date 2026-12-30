import { TextFieldElement, useForm } from 'react-hook-form-mui';
import { zodResolver } from '@hookform/resolvers/zod';

import { Typography, Container, Button, CircularProgress } from '@mui/material';

import FormRow from './FormRow';

import {
  DriverFormSchema,
  type DriverFormInput,
  type DriverFormValues,
  type UpdateFormProps,
} from '../types/types';

export default function UpdateForm({
  driver,
  submitHandler,
  isPending,
}: UpdateFormProps) {
  const {
    handleSubmit,
    reset,
    control,
    formState: { isValid, isDirty },
  } = useForm<DriverFormInput, unknown, DriverFormValues>({
    resolver: zodResolver(DriverFormSchema),
    mode: 'onChange',
    defaultValues: driver,
  });

  return (
    <>
      <Container maxWidth="md">
        <Typography
          variant="h4"
          component={'h2'}
          sx={{ fontWeight: 800, marginBlockEnd: 1 }}
        >
          Update Driver
        </Typography>
        <Typography sx={{ color: '#4b6159', marginBlockEnd: 3 }}>
          Fill in the details below to update a driver.
        </Typography>

        <form onSubmit={handleSubmit(submitHandler)}>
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
                backgroundColor: 'primary.dangersoft',
                borderRadius: 2.5,
              }}
            >
              Reset
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={!isDirty || !isValid || isPending}
              startIcon={
                isPending ? (
                  <CircularProgress size={16} color="inherit" />
                ) : null
              }
              sx={{
                fontWeight: 600,
                textTransform: 'none',
                color: 'primary.main',
                backgroundColor: 'primary.mainsoft',
                borderRadius: 2.5,
              }}
            >
              {isPending ? 'Saving' : 'Submit'}
            </Button>
          </FormRow>
        </form>
      </Container>
    </>
  );
}
