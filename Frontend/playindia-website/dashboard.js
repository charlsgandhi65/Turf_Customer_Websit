// Revenue & Payouts Trend Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Revenue',
                data: [45000, 52000, 48000, 61000, 58000, 70000],
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'Payouts',
                data: [38000, 43000, 41000, 52000, 49000, 59000],
                borderColor: '#9333EA',
                backgroundColor: 'rgba(147, 51, 234, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Revenue by Sport Category Chart
const sportCtx = document.getElementById('sportChart').getContext('2d');
const sportChart = new Chart(sportCtx, {
    type: 'bar',
    data: {
        labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
        datasets: [{
            label: 'Revenue (₹)',
            data: [30000, 19000, 12000, 8000],
            backgroundColor: '#FF6B00',
            borderRadius: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Close button functionality
document.querySelector('.close-button').addEventListener('click', function() {
    window.location.href = 'index.html';
});

// Stat card click handlers
document.querySelectorAll('.stat-card.clickable').forEach(card => {
    card.addEventListener('click', function() {
        console.log('Stat card clicked');
        // Add navigation logic here
    });
});

// Navigation items click handlers
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        // Only prevent default for hash links (like #settlements, #configuration)
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        }
        // Allow normal navigation for actual page links (like payments.html, dashboard.html)
    });
});
