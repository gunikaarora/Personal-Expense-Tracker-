const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const addExpenseBtn = document.getElementById("add-expense");
const expenseList = document.getElementById("list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function renderExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${expense.name} - ₹${expense.amount}
            <button class="delete-btn" onclick="deleteExpense(${index})">X</button>
        `;
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = total;
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value);

    if (name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense details");
        return;
    }

    expenses.push({ name, amount });
    expenseName.value = "";
    expenseAmount.value = "";
    renderExpenses();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
}

addExpenseBtn.addEventListener("click", addExpense);
document.addEventListener("DOMContentLoaded", renderExpenses);
