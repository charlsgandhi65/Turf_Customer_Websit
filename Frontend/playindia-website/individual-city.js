// City data
const cityData = {
    'Mumbai': {
        totalRevenue: '₹89,000',
        platformEarnings: '₹24,700',
        activeOperators: 8,
        totalBookings: 245,
        revenueChange: '+12.3%',
        earningsChange: '+10.5%',
        bookingsChange: '+8.7%',
        operators: [
            { name: 'SportZone Arena', bookings: 89, revenue: '₹24,500', platformFee: '₹6,860', status: 'Active' },
            { name: 'Green Turf Club', bookings: 67, revenue: '₹18,200', platformFee: '₹5,096', status: 'Active' },
            { name: 'Victory Sports', bookings: 54, revenue: '₹15,800', platformFee: '₹4,424', status: 'Active' },
            { name: 'Prime Play Ground', bookings: 35, revenue: '₹9,800', platformFee: '₹2,744', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [12000, 15000, 14500, 18000, 19500, 22000],
            platformEarning: [3360, 4200, 4060, 5040, 5460, 6160],
            payouts: [8640, 10800, 10440, 12960, 14040, 15840]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [12000, 7500, 4560, 3200]
        }
    },
    'Delhi': {
        totalRevenue: '₹76,500',
        platformEarnings: '₹21,420',
        activeOperators: 6,
        totalBookings: 198,
        revenueChange: '+9.8%',
        earningsChange: '+8.2%',
        bookingsChange: '+6.5%',
        operators: [
            { name: 'Capital Sports Arena', bookings: 72, revenue: '₹20,500', platformFee: '₹5,740', status: 'Active' },
            { name: 'Delhi Turf Club', bookings: 58, revenue: '₹16,800', platformFee: '₹4,704', status: 'Active' },
            { name: 'Metro Sports Complex', bookings: 45, revenue: '₹13,200', platformFee: '₹3,696', status: 'Active' },
            { name: 'City Play Arena', bookings: 23, revenue: '₹6,500', platformFee: '₹1,820', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [10500, 13200, 12800, 15600, 17200, 19000],
            platformEarning: [2940, 3696, 3584, 4368, 4816, 5320],
            payouts: [7560, 9504, 9216, 11232, 12384, 13680]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [10200, 6800, 3900, 2800]
        }
    },
    'Bangalore': {
        totalRevenue: '₹95,200',
        platformEarnings: '₹26,656',
        activeOperators: 10,
        totalBookings: 312,
        revenueChange: '+15.2%',
        earningsChange: '+13.8%',
        bookingsChange: '+11.2%',
        operators: [
            { name: 'Bangalore Sports Hub', bookings: 98, revenue: '₹28,000', platformFee: '₹7,840', status: 'Active' },
            { name: 'Silicon Valley Turf', bookings: 82, revenue: '₹23,500', platformFee: '₹6,580', status: 'Active' },
            { name: 'Garden City Arena', bookings: 76, revenue: '₹21,800', platformFee: '₹6,104', status: 'Active' },
            { name: 'Tech Park Sports', bookings: 56, revenue: '₹16,200', platformFee: '₹4,536', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [14000, 17500, 16800, 20500, 22000, 24500],
            platformEarning: [3920, 4900, 4704, 5740, 6160, 6860],
            payouts: [10080, 12600, 12096, 14760, 15840, 17640]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [13500, 9200, 5800, 4200]
        }
    },
    'Pune': {
        totalRevenue: '₹68,400',
        platformEarnings: '₹19,152',
        activeOperators: 7,
        totalBookings: 176,
        revenueChange: '+10.5%',
        earningsChange: '+9.2%',
        bookingsChange: '+7.8%',
        operators: [
            { name: 'Pune Sports Complex', bookings: 65, revenue: '₹18,500', platformFee: '₹5,180', status: 'Active' },
            { name: 'Shivaji Arena', bookings: 52, revenue: '₹14,900', platformFee: '₹4,172', status: 'Active' },
            { name: 'University Turf', bookings: 38, revenue: '₹10,800', platformFee: '₹3,024', status: 'Active' },
            { name: 'West Side Sports', bookings: 21, revenue: '₹6,000', platformFee: '₹1,680', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [9500, 11800, 11200, 13800, 15200, 17500],
            platformEarning: [2660, 3304, 3136, 3864, 4256, 4900],
            payouts: [6840, 8496, 8064, 9936, 10944, 12600]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [9800, 6200, 4100, 2900]
        }
    },
    'Hyderabad': {
        totalRevenue: '₹72,800',
        platformEarnings: '₹20,384',
        activeOperators: 8,
        totalBookings: 189,
        revenueChange: '+11.8%',
        earningsChange: '+10.3%',
        bookingsChange: '+8.9%',
        operators: [
            { name: 'Hyderabad Sports Arena', bookings: 70, revenue: '₹19,800', platformFee: '₹5,544', status: 'Active' },
            { name: 'Cyberabad Turf', bookings: 56, revenue: '₹15,900', platformFee: '₹4,452', status: 'Active' },
            { name: 'Hitech City Sports', bookings: 42, revenue: '₹11,900', platformFee: '₹3,332', status: 'Active' },
            { name: 'Nizam Arena', bookings: 21, revenue: '₹6,300', platformFee: '₹1,764', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [10200, 12700, 12100, 14900, 16400, 18900],
            platformEarning: [2856, 3556, 3388, 4172, 4592, 5292],
            payouts: [7344, 9144, 8712, 10728, 11808, 13608]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [10500, 6900, 4200, 3100]
        }
    },
    'Chennai': {
        totalRevenue: '₹65,300',
        platformEarnings: '₹18,284',
        activeOperators: 6,
        totalBookings: 167,
        revenueChange: '+8.9%',
        earningsChange: '+7.5%',
        bookingsChange: '+6.2%',
        operators: [
            { name: 'Chennai Sports Hub', bookings: 62, revenue: '₹17,500', platformFee: '₹4,900', status: 'Active' },
            { name: 'Marina Arena', bookings: 49, revenue: '₹13,900', platformFee: '₹3,892', status: 'Active' },
            { name: 'Madras Turf Club', bookings: 36, revenue: '₹10,200', platformFee: '₹2,856', status: 'Active' },
            { name: 'South City Sports', bookings: 20, revenue: '₹5,700', platformFee: '₹1,596', status: 'Active' }
        ],
        revenueData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            revenue: [9200, 11400, 10900, 13400, 14700, 16900],
            platformEarning: [2576, 3192, 3052, 3752, 4116, 4732],
            payouts: [6624, 8208, 7848, 9648, 10584, 12168]
        },
        sportData: {
            labels: ['Cricket', 'Football', 'Badminton', 'Tennis'],
            values: [9500, 6100, 3800, 2700]
        }
    }
};

// Get city name from URL parameter
function getCityFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('city') || 'Mumbai';
}

// Load city data
function loadCityData() {
    const cityName = getCityFromURL();
    const data = cityData[cityName];

    if (!data) {
        window.location.href = 'city-revenue.html';
        return;
    }

    // Update page title and headers
    document.getElementById('cityName').textContent = cityName;
    document.getElementById('tableTitle').textContent = `Top Performing Operators in ${cityName}`;

    // Update stat cards
    document.getElementById('totalRevenue').textContent = data.totalRevenue;
    document.getElementById('platformEarnings').textContent = data.platformEarnings;
    document.getElementById('activeOperators').textContent = data.activeOperators;
    document.getElementById('totalBookings').textContent = data.totalBookings;

    // Populate operators table
    const tbody = document.getElementById('operatorsTableBody');
    tbody.innerHTML = '';
    data.operators.forEach(operator => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${operator.name}</td>
            <td>${operator.bookings}</td>
            <td>${operator.revenue}</td>
            <td>${operator.platformFee}</td>
            <td><span class="table-status-badge ${operator.status.toLowerCase()}">${operator.status}</span></td>
        `;
        tbody.appendChild(row);
    });

    // Initialize charts
    initializeCharts(data);
}

// Initialize charts
function initializeCharts(data) {
    // Revenue Chart
    const revenueCtx = document.getElementById('cityRevenueChart').getContext('2d');
    new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: data.revenueData.labels,
            datasets: [
                {
                    label: 'Revenue',
                    data: data.revenueData.revenue,
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Platform Earning',
                    data: data.revenueData.platformEarning,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Payouts',
                    data: data.revenueData.payouts,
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

    // Sport Chart
    const sportCtx = document.getElementById('citySportChart').getContext('2d');
    new Chart(sportCtx, {
        type: 'bar',
        data: {
            labels: data.sportData.labels,
            datasets: [{
                label: 'Revenue (₹)',
                data: data.sportData.values,
                backgroundColor: '#000000',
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
}

// Load data when page loads
document.addEventListener('DOMContentLoaded', loadCityData);
