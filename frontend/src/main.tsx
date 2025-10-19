import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import './styles/main.scss';
import VueExpenseSummary from './components/VueExpenseSummary.ce.vue';

if (!customElements.get('vue-expense-summary')) {
  customElements.define('vue-expense-summary', VueExpenseSummary);
}

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
