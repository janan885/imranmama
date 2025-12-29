// Initialize data
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    loadRecentTransactions();
    updateSummaryCards();
    animateScore();
});

function initializeCharts() {
    // Monthly Chart
    const monthlyCtx = document.getElementById('monthlyChart').getContext('2d');
    new Chart(monthlyCtx, {
        type: 'bar',
        data: {
            labels: ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون'],
            datasets: [{
                label: 'آمدنی',
                data: [65000, 59000, 80000, 81000, 56000, 75000],
                backgroundColor: '#4'
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Financial Health Score Animation
function animateScore() {
    const scorePath = document.querySelector('.score-value');
    const scoreNumber = document.querySelector('.score-number');
    const targetScore = 75;
    let currentScore = 0;

    const interval = setInterval(() => {
        if (currentScore >= targetScore) {
            clearInterval(interval);
            return;
        }
        currentScore++;
        scoreNumber.textContent = currentScore;
        scorePath.setAttribute('stroke-dasharray', `${currentScore}, 100`);
    }, 20);
}

// Add reminder functionality
document.querySelectorAll('.remind-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Check if browser supports notifications
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('ادائیگی کی یاد دہانی', {
                        body: 'آپ کو بجلی کا بل ادا کرنا ہے',
                        icon: '/icon.png'
                    });
                }
            });
        }
    });
});

// Add new goal functionality
document.querySelector('.add-goal-btn')?.addEventListener('click', function() {
    // Show modal or form to add new goal
    alert('نیا بچت کا ہدف شامل کریں');
}); 