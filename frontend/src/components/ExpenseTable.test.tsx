import { render, screen } from '@testing-library/react';
import ExpenseTable, { type Expense } from './ExpenseTable';

describe('ExpenseTable', () => {
  const sampleExpenses: Expense[] = [
    { id: 1, description: 'Flight', category: 'Travel', amount: 420.5, incurred_at: '2024-04-12' },
    { id: 2, description: 'Hotel', category: 'Lodging', amount: 310, incurred_at: '2024-04-13' }
  ];

  it('renders a table with expenses', () => {
    render(<ExpenseTable expenses={sampleExpenses} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Flight')).toBeInTheDocument();
    expect(screen.getByText('Hotel')).toBeInTheDocument();
  });

  it('renders an empty state when there is no data', () => {
    render(<ExpenseTable expenses={[]} />);
    expect(screen.getByText('No expenses recorded yet.')).toBeInTheDocument();
  });
});
