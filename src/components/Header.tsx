import type { Expense } from '../ExpenseTracker';

interface HeaderProps {
  title: string;
  description: string;
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

const Header = ({ title, description, balance, totalIncome, totalExpense }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header__content">
        <h1 className="header__title">{title}</h1>
        <p className="header__description">{description}</p>
      </div>
      <div className="header__stats">
        <div className="stat-card balance">
          <span className="stat-label">Balance</span>
          <span className="stat-value">${balance.toFixed(2)}</span>
        </div>
        <div className="stat-card income">
          <span className="stat-label">Total Income</span>
          <span className="stat-value">+${totalIncome.toFixed(2)}</span>
        </div>
        <div className="stat-card expense">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-value">-${totalExpense.toFixed(2)}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;