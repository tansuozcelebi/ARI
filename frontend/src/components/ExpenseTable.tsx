import './ExpenseTable.scss';

export type Expense = {
  id: number;
  description: string;
  category: string;
  amount: number;
  incurred_at: string;
};

type Props = {
  expenses: Expense[];
};

function ExpenseTable({ expenses }: Props) {
  if (expenses.length === 0) {
    return <p className="empty-state">No expenses recorded yet.</p>;
  }

  return (
    <table className="expense-table" data-testid="expense-table">
      <thead>
        <tr>
          <th>Description</th>
          <th>Category</th>
          <th className="numeric">Amount (₺)</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          <tr key={expense.id}>
            <td>{expense.description}</td>
            <td>{expense.category}</td>
            <td className="numeric">{expense.amount.toFixed(2)}</td>
            <td>{expense.incurred_at}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;
