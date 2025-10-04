document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expense-form');
    const formTitle = document.getElementById('form-title');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const expenseList = document.getElementById('expense-list');
    const totalSpentEl = document.getElementById('total-spent');
    const categorySummaryEl = document.getElementById('category-summary');
    const filterCategoryEl = document.getElementById('filter-category');
    const filterMonthEl = document.getElementById('filter-month');
    
    const expenseIdInput = document.getElementById('expense-id');
    const amountInput = document.getElementById('amount');
    const categoryInput = document.getElementById('category');
    const dateInput = document.getElementById('date');
    const noteInput = document.getElementById('note');

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

    const saveExpenses = () => {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    };

    const render = () => {
        const categoryFilter = filterCategoryEl.value;
        const monthFilter = filterMonthEl.value;

        let filteredExpenses = expenses;

        if (categoryFilter !== 'all') {
            filteredExpenses = filteredExpenses.filter(e => e.category === categoryFilter);
        }

        if (monthFilter !== 'all') {
            filteredExpenses = filteredExpenses.filter(e => e.date.startsWith(monthFilter));
        }
        
        expenseList.innerHTML = '';
        categorySummaryEl.innerHTML = '';

        if (filteredExpenses.length === 0) {
            expenseList.innerHTML = '<tr><td colspan="5" style="text-align:center;">No expenses found.</td></tr>';
        } else {
            filteredExpenses
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .forEach(expense => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${expense.date}</td>
                    <td>${expense.category}</td>
                    <td>₹${parseFloat(expense.amount).toFixed(2)}</td>
                    <td>${expense.note}</td>
                    <td class="actions">
                        <button class="btn-edit" onclick="editExpenseHandler('${expense.id}')">Edit</button>
                        <button class="btn-delete" onclick="deleteExpenseHandler('${expense.id}')">Delete</button>
                    </td>
                `;
                expenseList.appendChild(row);
            });
        }

        const totalSpent = filteredExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
        totalSpentEl.textContent = `₹${totalSpent.toFixed(2)}`;

        const categorySummary = filteredExpenses.reduce((summary, e) => {
            summary[e.category] = (summary[e.category] || 0) + parseFloat(e.amount);
            return summary;
        }, {});

        if (Object.keys(categorySummary).length === 0) {
            categorySummaryEl.innerHTML = '<li>No spending to show</li>';
        } else {
            for (const category in categorySummary) {
                const li = document.createElement('li');
                li.innerHTML = `<span>${category}</span> <span>₹${categorySummary[category].toFixed(2)}</span>`;
                categorySummaryEl.appendChild(li);
            }
        }
        
        populateFilters();
    };
    
    const populateFilters = () => {
        const categories = ['all', ...new Set(expenses.map(e => e.category))];
        const currentCategory = filterCategoryEl.value;
        filterCategoryEl.innerHTML = categories.map(c => `<option value="${c}">${c === 'all' ? 'All Categories' : c}</option>`).join('');
        filterCategoryEl.value = currentCategory;

        const months = ['all', ...new Set(expenses.map(e => e.date.substring(0, 7)))];
        const currentMonth = filterMonthEl.value;
        filterMonthEl.innerHTML = months.map(m => `<option value="${m}">${m === 'all' ? 'All Months' : new Date(m + '-02').toLocaleString('default', { month: 'long', year: 'numeric' })}</option>`).join('');
        filterMonthEl.value = currentMonth;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!amountInput.value || !categoryInput.value || !dateInput.value) {
            alert('Please fill in Amount, Category, and Date.');
            return;
        }
        
        const id = expenseIdInput.value;
        const expenseData = {
            id: id || Date.now().toString(),
            amount: amountInput.value,
            category: categoryInput.value.trim(),
            date: dateInput.value,
            note: noteInput.value.trim()
        };

        if (id) {
            const index = expenses.findIndex(e => e.id === id);
            if (index > -1) {
                expenses[index] = expenseData;
            }
        } else {
            expenses.push(expenseData);
        }

        saveExpenses();
        resetForm();
        render();
    });

    cancelBtn.addEventListener('click', () => {
        resetForm();
    });

    filterCategoryEl.addEventListener('change', render);
    filterMonthEl.addEventListener('change', render);

    window.editExpenseHandler = (id) => {
        const expense = expenses.find(e => e.id === id);
        if (!expense) return;

        formTitle.textContent = 'Update Expense';
        submitBtn.textContent = 'Update Expense';
        cancelBtn.style.display = 'inline-block';

        expenseIdInput.value = expense.id;
        amountInput.value = expense.amount;
        categoryInput.value = expense.category;
        dateInput.value = expense.date;
        noteInput.value = expense.note;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.deleteExpenseHandler = (id) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            expenses = expenses.filter(e => e.id !== id);
            saveExpenses();
            render();
        }
    };
    
    const resetForm = () => {
        form.reset();
        expenseIdInput.value = '';
        formTitle.textContent = 'Add New Expense';
        submitBtn.textContent = 'Add Expense';
        cancelBtn.style.display = 'none';
        dateInput.value = new Date().toISOString().split('T')[0];
    };

    resetForm();
    render();
});