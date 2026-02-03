
import ExpenseItem from './ExpenseItem';
import type { Expense } from '../ExpenseTracker';

interface ExpenseListProps {
  items: Expense[];
  onDelete: (id: string) => void;
}

const ExpenseList = ({ items, onDelete }: ExpenseListProps) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No transactions yet. Add your first income or expense above!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {items.map(item => (
        <ExpenseItem
          key={item.id}
          id={item.id}
          description={item.description}
          amount={item.amount}
          date={item.date}
          category={item.category}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ExpenseList