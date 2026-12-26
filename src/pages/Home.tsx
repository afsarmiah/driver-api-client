import UserList from '../components/UserList';

const users = [
  {
    firstname: 'Afsar',
    lastname: 'Miah',
    age: 26,
    email: 'test@test.com',
    _id: '1234',
  },
];

const deleteHandler = () => {};

export default function Home() {
  return <UserList drivers={users} deleteHandler={deleteHandler} />;
}
