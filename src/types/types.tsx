import { z } from 'zod';

export const driverSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  email: z.string(),
  age: z.number(),
  _id: z.string(),
});

type Driver = z.infer<typeof driverSchema>;

type DriverInput = Omit<Driver, '_id'>;

interface UserListProps {
  drivers: Driver[];
  deleteHandler: (id: string) => void;
  deletingId: string | undefined;
}

type UpdateDriverArgs = { id: Driver['_id']; data: Partial<DriverInput> };

export const DriverFormSchema = z.object({
  firstname: z.string().trim().min(1, 'First name is required'),
  lastname: z.string().trim().min(1, 'Last name is required'),
  age: z.coerce
    .number({ error: 'Age must be a number' })
    .int('Age must be a whole number')
    .min(16, 'Driver must be at least 16')
    .max(100, 'Age must be 100 or under'),
  email: z.email('Enter a valid email address'),
});

type DriverFormInput = z.input<typeof DriverFormSchema>; // what the fields hold
type DriverFormValues = z.output<typeof DriverFormSchema>; // what you get after validation

type AddFormProps = {
  submitHandler: (data: DriverFormValues) => void | Promise<void>;
  isPending: boolean;
};

// type UpdateFormProps = {
//   driver: Driver
//   submitHandler: (data: DriverFormValues) => void | Promise<void>;
// }

type UpdateFormProps = {
  driver: Driver;
  submitHandler: (data: DriverFormValues) => void;
  isPending: boolean;
};

export type {
  Driver,
  DriverInput,
  UserListProps,
  UpdateDriverArgs,
  DriverFormInput,
  DriverFormValues,
  AddFormProps,
  UpdateFormProps,
};
