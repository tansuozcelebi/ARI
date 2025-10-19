import { useQuery } from '@tanstack/react-query';
import { fetchExpenses } from '../api/client';
import type { Expense } from '../components/ExpenseTable';

export function useExpenses() {
  return useQuery<Expense[], Error>({
    queryKey: ['expenses'],
    queryFn: fetchExpenses,
    staleTime: 60_000,
  });
}
