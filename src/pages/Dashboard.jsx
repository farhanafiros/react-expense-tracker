
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Trash2,
  LogOut,
  Receipt,
} from "lucide-react";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const storageKey = `transactions_${user.id}`;

  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(
      localStorage.getItem(`transactions_${user.id}`) || "[]"
    );
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(transactions)
    );
  }, [transactions, storageKey]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expenses;

  function formatMoney(value) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  }

  function addTransaction(e) {
    e.preventDefault();

    if (Number(amount) <= 0 || !title.trim()) {
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      type,
      date,
    };

    setTransactions((prev) => [
      newTransaction,
      ...prev,
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
    setDate(new Date().toISOString().split("T")[0]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const filteredTransactions = transactions.filter(
    (item) => filter === "all" || item.type === filter
  );

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <div className="logo-icon">
            <Wallet size={22} />
          </div>
          <h2>Expense<span>Flow</span></h2>
        </div>

        <div className="user-area">
          <span>Hello, {user.name}</span>

          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <h1>Expense Dashboard</h1>
            <p>Manage your income and expenses in one place.</p>
          </div>

          <div className="today">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
        </section>

        <section className="summary">
          <div className="summary-card balance-card">
            <div className="summary-top">
              <div>
                <p>Total Balance</p>
                <h2>{formatMoney(balance)}</h2>
              </div>
              <div className="summary-icon"><Wallet /></div>
            </div>
            <span>Income minus expenses</span>
          </div>

          <div className="summary-card income-card">
            <div className="summary-top">
              <div>
                <p>Total Income</p>
                <h2>{formatMoney(income)}</h2>
              </div>
              <div className="summary-icon"><TrendingUp /></div>
            </div>
            <span>Money received</span>
          </div>

          <div className="summary-card expense-card">
            <div className="summary-top">
              <div>
                <p>Total Expenses</p>
                <h2>{formatMoney(expenses)}</h2>
              </div>
              <div className="summary-icon"><TrendingDown /></div>
            </div>
            <span>Money spent</span>
          </div>
        </section>

        <section className="content-grid">
          <div className="form-card">
            <div className="section-heading">
              <div className="heading-icon"><Plus /></div>
              <div>
                <h2>Add Transaction</h2>
                <p>Record your money activity</p>
              </div>
            </div>

            <div className="type-selector">
              <button
                type="button"
                className={type === "expense" ? "type-btn active-expense" : "type-btn"}
                onClick={() => setType("expense")}
              >
                <TrendingDown size={17} /> Expense
              </button>

              <button
                type="button"
                className={type === "income" ? "type-btn active-income" : "type-btn"}
                onClick={() => setType("income")}
              >
                <TrendingUp size={17} /> Income
              </button>
            </div>

            <form onSubmit={addTransaction}>
              <label>Transaction Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Grocery shopping"
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Shopping</option>
                <option>Transport</option>
                <option>Education</option>
                <option>Salary</option>
                <option>Freelance</option>
                <option>Bills</option>
                <option>Entertainment</option>
                <option>Health</option>
                <option>Other</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <button className="add-btn" type="submit">
                <Plus size={18} /> Add Transaction
              </button>
            </form>
          </div>

          <div className="history-card">
            <div className="section-heading">
              <div className="heading-icon"><Receipt /></div>
              <div>
                <h2>Transaction History</h2>
                <p>Your recent money activity</p>
              </div>
            </div>

            <div className="filter-buttons">
              <button
                className={filter === "all" ? "filter-active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={filter === "income" ? "filter-active" : ""}
                onClick={() => setFilter("income")}
              >
                Income
              </button>
              <button
                className={filter === "expense" ? "filter-active" : ""}
                onClick={() => setFilter("expense")}
              >
                Expenses
              </button>
            </div>

            <div className="transaction-list">
              {filteredTransactions.length === 0 ? (
                <div className="empty-state">
                  <Receipt size={45} />
                  <h3>No transactions yet</h3>
                  <p>Add your first income or expense.</p>
                </div>
              ) : (
                filteredTransactions.map((item) => (
                  <div className="transaction" key={item.id}>
                    <div className={`transaction-icon ${item.type}`}>
                      {item.type === "income" ? <TrendingUp /> : <TrendingDown />}
                    </div>

                    <div className="transaction-info">
                      <h3>{item.title}</h3>
                      <p>{item.category} • {item.date}</p>
                    </div>

                    <div className="transaction-right">
                      <h3 className={item.type}>
                        {item.type === "income" ? "+" : "-"}
                        {formatMoney(item.amount)}
                      </h3>

                      <button
                        className="delete-btn"
                        onClick={() => deleteTransaction(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        <footer>
          <Wallet size={16} />
          <p>ExpenseFlow • Manage your money smartly</p>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
