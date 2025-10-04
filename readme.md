# Personal Expense Tracker

A simple, clean, and efficient web application for tracking personal expenses. This project is built entirely with frontend technologies (HTML, CSS, and JavaScript) and uses the browser's `localStorage` to save data, meaning no backend or database is required.

The application allows users to add, view, update, and delete their expenses, as well as view summary reports and filter their data for better insights into their spending habits.

## Features

This project implements all the required features for a robust expense tracker:

### Must-Haves

* ✅ **Add Expense**: Easily add new expenses with amount, category, date, and a note.
* ✅ **View Expenses**: See a sorted list of all recorded expenses in a clean table format.
* ✅ **Update Expense**: Click the "Edit" button to load an expense's details back into the form for modification.
* ✅ **Delete Expense**: Remove any expense with a single click (includes a confirmation prompt).
* ✅ **Save Data**: All data is automatically saved to the browser's `localStorage`, so your expenses persist even after closing the tab.
* ✅ **Basic Validation**: The form ensures that essential fields like amount, category, and date are filled out before submission.

### Good-to-Haves

* ✅ **Add Categories**: Users can define their own categories for expenses.
* ✅ **Summary Reports**: The dashboard displays the total amount spent and a breakdown of spending by category for the filtered period.
* ✅ **Add Filters**: Dynamically filter the expense list and summary reports by category or by month.
* ✅ **Simple UI**: A modern, responsive, and user-friendly interface that is easy to navigate.

## Tech Stack

* **HTML5**: For the structure and content of the application.
* **CSS3**: For styling, layout, and responsiveness.
* **JavaScript (ES6+)**: For all the application logic, interactivity, and data management.

## How to Run the Project

There are two easy ways to run this project:

### Method 1: Simple (Open in Browser)

1.  Make sure all three files (`index.html`, `style.css`, and `script.js`) are in the same folder.
2.  Navigate to that folder on your computer.
3.  Double-click the `index.html` file.
4.  It will open directly in your default web browser, and the application will be ready to use.

### Method 2: Recommended (Using VS Code Live Server)

1.  Open your project folder in Visual Studio Code.
2.  Install the **Live Server** extension if you haven't already.
3.  Right-click on the `index.html` file in the VS Code explorer.
4.  Select **"Open with Live Server"**.
5.  This will start a local server and open the application in your browser. This method is great because it automatically reloads the page whenever you save a file.

## File Structure

The project is organized into three separate files for clarity and maintainability:

* `index.html`: Contains the HTML markup that defines the structure of the user interface.
* `style.css`: Contains all the CSS rules for styling the application, including colors, fonts, and layout.
* `script.js`: Contains all the JavaScript logic that makes the application functional, including event handling, data manipulation, and interaction with `localStorage`.