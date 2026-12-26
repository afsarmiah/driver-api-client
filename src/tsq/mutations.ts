import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addDriver, updateDriver, deleteDriver } from '../API';

export const useAdd = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addDriver,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
};

export const useUpdate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDriver,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
};

export const useDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDriver,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
};
