interface UserListProps {
  drivers: Driver[];
  deleteHandler: (id:string) => void;
}

interface Driver {
  firstname: string;
  lastname: string;
  age: number;
  email: string;
  _id: string
}

export type { UserListProps, Driver };
