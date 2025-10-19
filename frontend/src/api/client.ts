import axios from 'axios';
import type { Expense } from '../components/ExpenseTable';

export async function fetchExpenses(): Promise<Expense[]> {
  const response = await axios.get<Expense[]>('/api/expenses');
  return response.data;
}
