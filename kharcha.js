// Initialize data
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let categories = {
    // Ghar ka Kharcha
    'کھانا پینا': { 
        icon: 'fa-utensils', 
        color: '#FF9800',
        subCategories: ['گروسری', 'سبزیاں', 'فروٹ', 'گوشت', 'دودھ']
    },
    'گھریلو اخراجات': {
        icon: 'fa-home',
        color: '#4CAF50',
        subCategories: ['بجلی', 'گیس', 'پانی', 'انٹرنیٹ', 'فون']
    },
    'کرایہ': {
        icon: 'fa-building',
        color: '#2196F3',
        subCategories: ['گھر کا کرایہ', 'دفتر کا کرایہ']
    },

    // Family Expenses
    'بیوی کا خرچہ': {
        icon: 'fa-user',
        color: '#E91E63',
        subCategories: ['کپڑے', 'جیولری', 'میک اپ', 'پرسنل آئٹمز']
    },
    'بچوں کا خرچہ': {
        icon: 'fa-child',
        color: '#9C27B0',
        subCategories: ['کھیل کود', 'کپڑے', 'ناشتہ', 'پاکٹ منی']
    },
    'تعلیم': {
        icon: 'fa-graduation-cap',
        color: '#3F51B5',
        subCategories: ['فیس', 'کتابیں', 'یونیفارم', 'ٹیوشن', 'سکول ٹرانسپورٹ']
    },

    // Transport
    'گاڑی': {
        icon: 'fa-car',
        color: '#795548',
        subCategories: ['پیٹرول', 'مرمت', 'انشورنس', 'ٹیکس']
    },
    'ٹرانسپورٹ': {
        icon: 'fa-bus',
        color: '#607D8B',
        subCategories: ['بس', 'ٹیکسی', 'ریکشہ']
    },

    // Health & Medical
    'صحت': {
        icon: 'fa-hospital',
        color: '#F44336',
        subCategories: ['دوائیاں', 'ڈاکٹر فیس', 'لیب ٹیسٹ', 'دانتوں کا علاج']
    },

    // Social & Entertainment
    'مہمان': {
        icon: 'fa-users',
        color: '#009688',
        subCategories: ['کھانا', 'تحائف', 'تفریح']
    },
    'تفریح': {
        icon: 'fa-film',
        color: '#673AB7',
        subCategories: ['سینما', 'ریستوران', 'سیر سپاٹا']
    },

    // Others
    'دیگر': {
        icon: 'fa-ellipsis-h',
        color: '#757575',
        subCategories: ['تحائف', 'چندہ', 'متفرق']
    }
}; 

// Get DOM elements
const modal = document.getElementById('expenseModal');
const addBtn = document.getElementById('addExpenseBtn');
const expenseForm = document.getElementById('expenseForm');
const expensesList = document.getElementById('expensesList');

// Show modal when add button is clicked
addBtn.onclick = function() {
    modal.style.display = "block";
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Handle form submission
expenseForm.onsubmit = function(e) {
    e.preventDefault();
    
    const expense = {
        amount: Number(document.getElementById('amount').value),
        description: document.getElementById('description').value,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };
    
    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    
    updateExpensesList();
    updateCategoryTotals();
    
    modal.style.display = "none";
    expenseForm.reset();
}

// Update expenses list
function updateExpensesList() {
    expensesList.innerHTML = '';
    expenses.forEach((expense, index) => {
        const expenseItem = document.createElement('div');
        expenseItem.className = 'expense-item';
        expenseItem.innerHTML = `
            <span>${expense.amount} روپے</span>
            <span>${expense.description}</span>
            <span>${expense.date}</span>
            <span>${expense.category}</span>
            <button class="delete-btn" data-index="${index}">حذف کریں</button>
        `;
        expensesList.appendChild(expenseItem);
    });
}

// Update category totals
function updateCategoryTotals() {
    // Implementation needed
}

// Initialize Chart.js
function initializeCharts() {
    const ctx = document.getElementById('expenseChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون'],
            datasets: [{
                label: 'ماہانہ خرچہ',
                data: [12000, 19000, 15000, 17000, 16000, 14000],
                backgroundColor: '#2196F3'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Chart type switcher
    document.querySelectorAll('.chart-type-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.chart-type-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            chart.config.type = this.dataset.type;
            chart.update();
        });
    });
}

// Search functionality
document.querySelector('.search-box input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredExpenses = expenses.filter(expense => 
        expense.description.toLowerCase().includes(searchTerm) ||
        expense.category.toLowerCase().includes(searchTerm)
    );
    updateExpensesList(filteredExpenses);
});

// Sort functionality
document.querySelector('.sort-btn').addEventListener('click', function() {
    expenses.sort((a, b) => b.amount - a.amount);
    updateExpensesList();
});

// Export functionality
document.querySelector('.action-btn').addEventListener('click', function() {
    const csvContent = "data:text/csv;charset=utf-8," + 
        "تاریخ,تفصیل,قسم,رقم\n" +
        expenses.map(e => `${e.date},${e.description},${e.category},${e.amount}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "expenses.csv");
    document.body.appendChild(link);
    link.click();
});

// Time filter
document.getElementById('timeFilter').addEventListener('change', function(e) {
    const today = new Date();
    let filteredExpenses = [];
    
    switch(e.target.value) {
        case 'today':
            filteredExpenses = expenses.filter(expense => 
                new Date(expense.date).toDateString() === today.toDateString()
            );
            break;
        case 'week':
            const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            filteredExpenses = expenses.filter(expense => 
                new Date(expense.date) >= weekAgo
            );
            break;
        case 'month':
            filteredExpenses = expenses.filter(expense => 
                new Date(expense.date).getMonth() === today.getMonth()
            );
            break;
        default:
            filteredExpenses = expenses;
    }
    
    updateExpensesList(filteredExpenses);
    updateStats(filteredExpenses);
});

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    updateExpensesList();
    updateStats();
}); 