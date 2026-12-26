import { z } from 'zod';

const driverSchema = z.object({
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
}

type UpdateDriverArgs = { id: Driver['_id']; data: DriverInput };

export type {
  driverSchema,
  Driver,
  DriverInput,
  UserListProps,
  UpdateDriverArgs,
};
