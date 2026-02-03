import type { Expense } from '../ExpenseTracker';


interface itemProps{
    id : string
    description: string
    amount : number
    date: date
    category: "Income" | "Expense"
    onDelete: (id: string )=> void;
}

const ExpenseItem = ({id,description,amount,date,category, onDelete}: itemProps) =>{
    return(
        <div className ={`expense-item ${category}`}>
            <div className = "expense_info">
                {/* <p>{description}</p> */}
                {/* <p> {amount} </p> */}
            </div>
            <div className = "amount_info">
                <span>{category== "Income" ? "Income: ": "Expense: "}  {amount.toFixed(2)} {description} </span>
                
                <button onClick = {() => onDelete (id)}>Delete</button>

            </div>
        </div>
    )

}



export default ExpenseItem