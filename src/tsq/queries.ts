import { useQuery } from '@tanstack/react-query';
import { fetchDrivers } from '../API';

export const useDrivers = () => {
  return useQuery({
    queryKey: ['drivers'],
    queryFn: fetchDrivers,
    
  });
};
