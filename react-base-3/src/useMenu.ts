import { use } from 'react';
import { useQuery, skipToken } from '@tanstack/react-query';
import { CustomerContext } from './CustomerContext';
import { getItems } from './api';

export function useMenu() {
  const customer = use(CustomerContext);
  
  return useQuery({
    queryKey: ['items', customer],
    queryFn: customer === null
      ? skipToken
      : ({ signal }) => getItems(customer, signal),
  });
}