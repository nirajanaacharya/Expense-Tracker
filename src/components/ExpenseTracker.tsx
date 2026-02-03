import { useState } from 'react';
import Header from './Header';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';


export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: "income" | "expense";
}



const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID()
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  // Calculate totals
  const totalIncome = expenses
    .filter(e => e.category === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = expenses
    .filter(e => e.category === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="app">
      <Header
        title="Expense Tracker"
        description="Track your income and expenses"
        balance={balance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />
      
      <div className="container">
        <div className="main-content">
          <section className="form-section">
            <h2>Add Transaction</h2>
            <ExpenseForm onAdd={handleAddExpense} />
          </section>
          
          <section className="list-section">
            <h2>Transaction History</h2>
            <ExpenseList items={expenses} onDelete={handleDeleteExpense} />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;