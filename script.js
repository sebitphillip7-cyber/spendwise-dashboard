
// ==========================================
// SPENDWISE - WEEK 6 INTERACTIVE APPLICATION
// ==========================================

console.log("Welcome to SpendWise!");
console.log("JavaScript is working successfully.");

// 1. APPLICATION DATA

let monthlyIncome = 120000;
let monthlyBudget = 85000;

let expenses = [
    { name: "Groceries", amount: 8500, category: "Food" },
    { name: "Bus Fare", amount: 4000, category: "Transport" },
    { name: "House Rent", amount: 12000, category: "Rent" },
    { name: "Movie Ticket", amount: 3500, category: "Entertainment" },
    { name: "Electricity", amount: 2000, category: "Utilities" }
];

// 2. SELECT HTML ELEMENTS

const expenseForm = document.getElementById("expenseForm");

const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const expenseCategoryInput = document.getElementById("expenseCategory");

const totalBalanceDisplay = document.getElementById("totalBalance");
const monthlyIncomeDisplay = document.getElementById("monthlyIncome");
const monthlyExpensesDisplay = document.getElementById("monthlyExpenses");

const expenseList = document.getElementById("expenseList");
const budgetMessage = document.getElementById("budgetMessage");
const formMessage = document.getElementById("formMessage");

// 3. FORMAT MONEY

function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// 4. CALCULATE TOTAL EXPENSES

function calculateTotalExpenses() {

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// 5. CALCULATE BALANCE

function calculateBalance() {
    return monthlyIncome - calculateTotalExpenses();
}

// 6. UPDATE FINANCIAL SUMMARY

function updateSummary() {

    let totalExpenses = calculateTotalExpenses();
    let balance = calculateBalance();

    monthlyIncomeDisplay.textContent = formatMoney(monthlyIncome);
    monthlyExpensesDisplay.textContent = formatMoney(totalExpenses);
    totalBalanceDisplay.textContent = formatMoney(balance);

    if (totalExpenses > monthlyBudget) {

        budgetMessage.textContent =
            "Warning! You have exceeded your monthly budget.";

    } else if (totalExpenses === monthlyBudget) {

        budgetMessage.textContent =
            "You have reached your monthly budget limit.";

    } else {

        budgetMessage.textContent =
            "Good job! You are within your monthly budget.";

    }
}

// 7. DISPLAY EXPENSE RECORDS

function displayExpenses() {

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.textContent = "No expenses recorded yet.";
        return;
    }

    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        const expenseItem = document.createElement("div");
        expenseItem.className = "transaction-item";

        const expenseDetails = document.createElement("p");

        expenseDetails.textContent =
            expense.name + " - " + expense.category;

        const expenseAmount = document.createElement("p");

        expenseAmount.textContent = formatMoney(expense.amount);

        expenseItem.appendChild(expenseDetails);
        expenseItem.appendChild(expenseAmount);

        expenseList.appendChild(expenseItem);
    }
}

// 8. UPDATE CATEGORY TOTALS

function updateCategoryTotals() {

    let categoryTotals = {
        Food: 0,
        Transport: 0,
        Rent: 0,
        Entertainment: 0,
        Utilities: 0,
        Other: 0
    };

    for (let i = 0; i < expenses.length; i++) {

        let category = expenses[i].category;
        let amount = expenses[i].amount;

        if (categoryTotals[category] !== undefined) {
            categoryTotals[category] += amount;
        }
    }

    document.getElementById("foodTotal").textContent =
        formatMoney(categoryTotals.Food);

    document.getElementById("transportTotal").textContent =
        formatMoney(categoryTotals.Transport);

    document.getElementById("rentTotal").textContent =
        formatMoney(categoryTotals.Rent);

    document.getElementById("entertainmentTotal").textContent =
        formatMoney(categoryTotals.Entertainment);

    document.getElementById("utilitiesTotal").textContent =
        formatMoney(categoryTotals.Utilities);

    document.getElementById("otherTotal").textContent =
        formatMoney(categoryTotals.Other);
}

// 9. HANDLE FORM SUBMISSION

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = expenseNameInput.value.trim();
    let amount = Number(expenseAmountInput.value);
    let category = expenseCategoryInput.value;

    if (
        name === "" ||
        category === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        formMessage.textContent =
            "Please enter a valid expense name, amount and category.";

        return;
    }

    let newExpense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(newExpense);

    formMessage.textContent =
        "Expense added successfully!";

    updateSummary();

    displayExpenses();

    updateCategoryTotals();

    expenseForm.reset();

});

// 10. INITIALIZE APPLICATION

function initializeApp() {

    console.log("SpendWise application initialized.");

    updateSummary();

    displayExpenses();

    updateCategoryTotals();

    console.log("Total Expenses: " + calculateTotalExpenses());

    console.log("Remaining Balance: " + calculateBalance());

}

// START APPLICATION

initializeApp();
