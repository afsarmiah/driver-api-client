import { NavLink } from 'react-router';

import { CircularProgress } from '@mui/material';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Button,
  Avatar,
} from '@mui/material';

import type { UserListProps } from '../types/types';

export default function UserList({
  drivers,
  deleteHandler,
  deletingId,
}: UserListProps) {
  
  return (
    <>
      <Typography
        component={'h2'}
        gutterBottom
        sx={{ fontWeight: 800, fontSize: '30px', marginBlockEnd: 3 }}
      >
        Drivers
      </Typography>
      <TableContainer
        component={Paper}
        sx={{
          border: '1px solid #dfe7e4',
          boxShadow: 'none',
          borderRadius: 2.5,
        }}
      >
        <Table aria-label="Users Table">
          <TableHead
            sx={{
              '& .MuiTableCell-root': {
                color: '#4b6159',
                fontWeight: 600,
              },
              backgroundColor: 'background.default',
            }}
          >
            <TableRow hover>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Age</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {drivers.map((driver) => {
              const isDeleting = deletingId === driver._id;
              // console.log('isDeleting', isDeleting);

              return (
                <TableRow key={driver._id}>
                  <TableCell sx={{ fontWeight: 600 }}>
                    <Box
                      sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                    >
                      <Avatar />
                      {driver.firstname} {driver.lastname}
                    </Box>
                  </TableCell>
                  <TableCell>{driver.email}</TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {driver.age}
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}
                    >
                      <Button
                        component={NavLink}
                        to={`/update/${driver._id}`}
                        variant="contained"
                        sx={{
                          fontWeight: 600,
                          textTransform: 'none',
                          color: 'primary.main',
                          backgroundColor: 'primary.mainsoft',
                          borderRadius: 2.5,
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        onClick={() => {
                          deleteHandler(driver._id);
                        }}
                        variant="contained"
                        startIcon={
                          isDeleting ? (
                            <CircularProgress size={16} color="inherit" />
                          ) : null
                        }
                        sx={{
                          fontWeight: 600,
                          textTransform: 'none',
                          color: 'error.main',
                          backgroundColor: 'primary.dangersoft',
                          borderRadius: 2.5,
                        }}
                      >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
