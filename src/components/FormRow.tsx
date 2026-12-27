import { Box } from '@mui/material';
import type { ReactNode } from 'react';

export default function FormRow({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{ marginBlockEnd: 3, display: 'flex', justifyContent: 'end', gap: 1 }}
    >
      {children}
    </Box>
  );
}
