import { DRIVERS_API_ENDPOINT } from '../settings';

import type { Driver, DriverInput, UpdateDriverArgs } from '../types/types';

export const fetchDrivers = async (): Promise<Driver[]> => {
  const response = await fetch(DRIVERS_API_ENDPOINT);
  // console.log('fetchresponse', response, response.text);

  if (!response.ok) {
    throw new Error(`Failed to fetch drivers (${response.status})`);
  }

  return response.json();
};

export const addDriver = async (data: DriverInput): Promise<Driver> => {
  const response = await fetch(DRIVERS_API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  // console.log('addrepsonse', response, response.text);

  if (!response.ok) {
    throw new Error(`Failed to add driver (${response.status})`);
  }

  return response.json();
};

export const updateDriver = async ({
  id,
  data,
}: UpdateDriverArgs): Promise<Driver> => {
  const response = await fetch(`${DRIVERS_API_ENDPOINT}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  // console.log('updateresponse', response, response.text);

  if (!response.ok) {
    throw new Error(`Failed to update driver (${response.status})`);
  }

  return await response.json();
};

export async function deleteDriver(id: Driver['_id']): Promise<void> {
  const response = await fetch(`${DRIVERS_API_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });

  // console.log('deleteresponse', response);

  if (!response.ok) {
    throw new Error(`Failed to delete driver (${response.status})`);
  }
}
