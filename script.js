const balance = document.getElementById("balance");
const list = document.getElementById("list");
const form = document.getElementById("expense-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense(e) {
    e.preventDefault();

    const expense = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    expenses.push(expense);
    updateLocalStorage();
    init();

    text.value = "";
    amount.value = "";
}

function removeExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    updateLocalStorage();
    init();
}

function updateBalance() {
    const amounts = expenses.map(exp => exp.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0);
    balance.innerText = `₹${total}`;
}

function addExpenseDOM(expense) {
    const li = document.createElement("li");
    li.classList.add(expense.amount < 0 ? "minus" : "plus");

    li.innerHTML = `
        ${expense.text} <span>₹${expense.amount}</span>
        <button class="delete-btn" onclick="removeExpense(${expense.id})">x</button>
    `;

    list.appendChild(li);
}

function init() {
    list.innerHTML = "";
    expenses.forEach(addExpenseDOM);
    updateBalance();
}

function updateLocalStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

form.addEventListener("submit", addExpense);

init();
