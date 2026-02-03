import { useState } from 'react';
import type {Expense} from './ExpenseTracker'

interface ExpenseFormProps {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
}

const ExpenseForm = ({ onAdd }: ExpenseFormProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState<"income" | "expense">("expense");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description || !amount || !date) {
      alert("Please fill all the fields");
      return;
    }

    if (description.trim() === "") {
      alert("Description cannot be empty");
      return;
    }

    const amountNumber = parseFloat(amount);
    if (amountNumber <= 0 || isNaN(amountNumber)) {
      alert("Please enter a valid positive number");
      return;
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // End of today
    
    if (selectedDate > today) {
      alert("Date cannot be in the future");
      return;
    }

    onAdd({
      description,
      amount: amountNumber,
      date,
      category
    });

    // Clear form
    setDescription("");
    setAmount("");
    setDate("");
    setCategory("expense");
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <input
          id="description"
          type="text"
          placeholder="e.g., Grocery shopping"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          placeholder="0.00"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={e => setCategory(e.target.value as "income" | "expense")}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      
      <button type="submit" className="btn-submit">
        Add {category === "income" ? "Income" : "Expense"}
      </button>
    </form>
  );
};
export default ExpenseForm