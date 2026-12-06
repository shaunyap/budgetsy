import type { Transaction } from '../types';

export const spentByEnvelope = (transactions: Pick<Transaction, 'categoryId' | 'personalImpact'>[]) => {
  const totals = new Map<string, number>();
  transactions.forEach(transaction => {
    totals.set(
      transaction.categoryId,
      (totals.get(transaction.categoryId) || 0) + (Number(transaction.personalImpact) || 0)
    );
  });
  return totals;
};

export const isInMonth = (transaction: Pick<Transaction, 'date' | 'timestamp'>, year: number, month: number) => {
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(transaction.date)) {
    return transaction.date.slice(0, 7) === monthKey;
  }
  const date = new Date(transaction.timestamp);
  return date.getFullYear() === year && date.getMonth() === month;
};
