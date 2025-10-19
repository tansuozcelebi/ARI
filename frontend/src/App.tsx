import { useExpenses } from './hooks/useExpenses';
import ExpenseTable from './components/ExpenseTable';
import LoadingIndicator from './components/LoadingIndicator';
import ErrorBanner from './components/ErrorBanner';

function App() {
  const { data, isLoading, isError, error } = useExpenses();

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div>
          <h1>ARI Expenses</h1>
          <p>React dashboard backed by a MySQL-powered API, featuring a Vue widget.</p>
        </div>
      </header>

      <main className="app-shell__content">
        {isLoading && <LoadingIndicator message="Loading expenses" />}
        {isError && <ErrorBanner message={error?.message ?? 'Unable to load expenses'} />}
        {data && <ExpenseTable expenses={data} />}
      </main>

      <aside className="app-shell__sidebar">
        <section>
          <h2>Spending snapshot</h2>
          <p className="app-shell__hint">This widget is powered by Vue and consumes the same API data.</p>
          <vue-expense-summary expenses={JSON.stringify(data ?? [])}></vue-expense-summary>
        </section>
      </aside>
    </div>
  );
}

export default App;
