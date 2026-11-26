# SpendWise – Interactive Budget Dashboard

## Project Description

SpendWise is a personal budgeting application developed using HTML, CSS, and JavaScript. It helps users track their income, expenses, spending categories, and remaining balance.

This project was improved during PLP Week 6 to make the dashboard interactive.

## Improvements Made This Week

The following features were added:

- An interactive expense submission form.
- Automatic calculation of total expenses.
- Automatic calculation of the remaining balance.
- Dynamic financial summary updates.
- Expense category tracking.
- Recent transaction display.
- Budget warnings when spending exceeds the monthly budget.
- Input validation to prevent invalid expense records.

## 1. Conditional Statements

Conditional statements (`if`, `else if`, and `else`) are used to evaluate spending against the monthly budget.

The application displays different messages depending on whether expenses are below, equal to, or above the budget.

## 2. Arrays

Arrays are used to store multiple expense records.

Each expense contains:
- Expense name
- Amount
- Category

The `expenses` array allows users to add new records without creating separate variables for every expense.

The `push()` method adds new expenses to the array.

## 3. Loops

For loops are used to process expense records.

They help the application:
- Calculate total expenses.
- Display all transactions.
- Calculate spending for individual categories.

This makes it easier to manage multiple expense records.

## 4. DOM Manipulation

The Document Object Model (DOM) allows JavaScript to interact with HTML elements.

SpendWise uses:
- `document.getElementById()` to select HTML elements.
- `textContent` to update dashboard information.
- `document.createElement()` to create transaction elements.
- `appendChild()` to display new transactions.

This allows financial information to update directly on the webpage.

## 5. Event Listeners

The application uses `addEventListener()` to respond to user actions.

The expense form listens for the `submit` event.

When a user submits an expense:
1. JavaScript collects the entered information.
2. The application validates the information.
3. The new expense is added to the array.
4. Financial calculations are updated.
5. The transaction list is refreshed.
6. A success message is displayed.

The `preventDefault()` method prevents the page from refreshing when the form is submitted.

## 6. Challenges Encountered and Solutions

One challenge was connecting JavaScript functionality to the correct HTML elements.

This was resolved by assigning unique IDs to HTML elements and selecting them using `getElementById()`.

Another challenge was managing multiple expense records. This was solved by using arrays and loops.

Updating the dashboard automatically was also a challenge. DOM manipulation and event listeners were used to ensure that the information changes immediately after an expense is submitted.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- Git and GitHub
- Netlify

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Enter an expense name, amount, and category.
5. Click Add Expense.
6. View the updated financial dashboard.

## Project Files

- `index.html` – Application structure.
- `style.css` – Application styling and responsive layout.
- `script.js` – Application logic and interactivity.
- `README.md` – Project documentation.

## Conclusion

SpendWise demonstrates how JavaScript can make a budgeting application interactive through conditional statements, arrays, loops, DOM manipulation, functions, and event listeners.

The application allows users to manage expense records and monitor their spending directly from the dashboard.

## Live Website

SpendWise is deployed and publicly accessible through Netlify.

**Live Website:** https://spendwise-dashboard-n5qw.netlify.app

## GitHub Repository

**Repository:** https://github.com/sebitphillip7-cyber/spendwise-dashboard

## Deployment Summary

The SpendWise application was deployed using Netlify, connected to the GitHub repository.

This allows the website to be hosted online and updated when changes are pushed to GitHub.

## Lessons Learned

Through this project, I learned how to:

- Connect a GitHub repository to Netlify.
- Deploy a website online.
- Use JavaScript to create interactive applications.
- Update website content dynamically.
- Manage project versions using Git and GitHub.
- Test and troubleshoot a live website.