<template>
  <article class="summary-card">
    <p class="summary-card__headline">Total spend this period</p>
    <p class="summary-card__total">₺{{ total.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}</p>

    <section class="summary-card__breakdown">
      <h3>By category</h3>
      <ul>
        <li v-for="item in breakdown" :key="item.category">
          <span>{{ item.category }}</span>
          <span>₺{{ item.amount.toFixed(2) }}</span>
        </li>
      </ul>
    </section>

    <p class="summary-card__footnote">Widget implemented with Vue 3 Custom Elements.</p>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Expense {
  id: number;
  description: string;
  category: string;
  amount: number;
  incurred_at: string;
}

type Props = {
  expenses: string;
};

const props = defineProps<Props>();

const parsedExpenses = computed<Expense[]>(() => {
  try {
    const parsed = JSON.parse(props.expenses ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Unable to parse expenses payload', error);
    return [];
  }
});

const total = computed(() => parsedExpenses.value.reduce((sum, item) => sum + Number(item.amount ?? 0), 0));

const breakdown = computed(() => {
  const groups = new Map<string, number>();
  for (const expense of parsedExpenses.value) {
    groups.set(expense.category, (groups.get(expense.category) ?? 0) + Number(expense.amount ?? 0));
  }
  return Array.from(groups.entries()).map(([category, amount]) => ({ category, amount }));
});
</script>

<style scoped>
.summary-card {
  background: linear-gradient(160deg, #0f172a, #1d4ed8);
  color: #f8fafc;
  padding: 1.5rem;
  border-radius: 1rem;
  display: grid;
  gap: 1.25rem;
  box-shadow: 0 20px 35px -30px rgba(15, 23, 42, 0.9);
}

.summary-card__headline {
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  opacity: 0.8;
}

.summary-card__total {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
}

.summary-card__breakdown ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.5rem;
}

.summary-card__breakdown li {
  display: flex;
  justify-content: space-between;
  font-variant-numeric: tabular-nums;
}

.summary-card__footnote {
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
