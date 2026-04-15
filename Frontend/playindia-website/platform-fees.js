// Platform Fees Data
const platformFeesData = {
    all: [
        {
            name: 'SportZone Arena',
            location: 'Andheri West, Mumbai',
            pincode: '400058',
            owner: 'Rajesh Kumar',
            fee: 780,
            transactions: 3,
            lastTransaction: '2026-02-10',
            paymentId: 'PAY_001234'
        },
        {
            name: 'Green Turf Club',
            location: 'Bandra East, Mumbai',
            pincode: '400051',
            owner: 'Amit Sharma',
            fee: 380,
            transactions: 2,
            lastTransaction: '2026-02-09',
            paymentId: 'PAY_001235'
        },
        {
            name: 'Elite Sports Center',
            location: 'Powai, Mumbai',
            pincode: '400076',
            owner: 'Priya Desai',
            fee: 260,
            transactions: 2,
            lastTransaction: '2026-02-08',
            paymentId: 'PAY_001236'
        },
        {
            name: 'Champions Ground',
            location: 'Malad West, Mumbai',
            pincode: '400064',
            owner: 'Suresh Patel',
            fee: 320,
            transactions: 1,
            lastTransaction: '2026-02-07',
            paymentId: 'PAY_001237'
        },
        {
            name: 'PlayZone',
            location: 'Borivali East, Mumbai',
            pincode: '400066',
            owner: 'Neha Singh',
            fee: 150,
            transactions: 1,
            lastTransaction: '2026-02-06',
            paymentId: 'PAY_001238'
        }
    ],
    week: [
        {
            name: 'SportZone Arena',
            location: 'Andheri West, Mumbai',
            pincode: '400058',
            owner: 'Rajesh Kumar',
            fee: 520,
            transactions: 2,
            lastTransaction: '2026-02-10',
            paymentId: 'PAY_001234'
        },
        {
            name: 'Green Turf Club',
            location: 'Bandra East, Mumbai',
            pincode: '400051',
            owner: 'Amit Sharma',
            fee: 190,
            transactions: 1,
            lastTransaction: '2026-02-09',
            paymentId: 'PAY_001235'
        },
        {
            name: 'Elite Sports Center',
            location: 'Powai, Mumbai',
            pincode: '400076',
            owner: 'Priya Desai',
            fee: 130,
            transactions: 1,
            lastTransaction: '2026-02-08',
            paymentId: 'PAY_001236'
        }
    ],
    month: [
        {
            name: 'SportZone Arena',
            location: 'Andheri West, Mumbai',
            pincode: '400058',
            owner: 'Rajesh Kumar',
            fee: 780,
            transactions: 3,
            lastTransaction: '2026-02-10',
            paymentId: 'PAY_001234'
        },
        {
            name: 'Green Turf Club',
            location: 'Bandra East, Mumbai',
            pincode: '400051',
            owner: 'Amit Sharma',
            fee: 380,
            transactions: 2,
            lastTransaction: '2026-02-09',
            paymentId: 'PAY_001235'
        },
        {
            name: 'Elite Sports Center',
            location: 'Powai, Mumbai',
            pincode: '400076',
            owner: 'Priya Desai',
            fee: 260,
            transactions: 2,
            lastTransaction: '2026-02-08',
            paymentId: 'PAY_001236'
        },
        {
            name: 'Champions Ground',
            location: 'Malad West, Mumbai',
            pincode: '400064',
            owner: 'Suresh Patel',
            fee: 320,
            transactions: 1,
            lastTransaction: '2026-02-07',
            paymentId: 'PAY_001237'
        },
        {
            name: 'PlayZone',
            location: 'Borivali East, Mumbai',
            pincode: '400066',
            owner: 'Neha Singh',
            fee: 150,
            transactions: 1,
            lastTransaction: '2026-02-06',
            paymentId: 'PAY_001238'
        }
    ],
    year: [
        {
            name: 'SportZone Arena',
            location: 'Andheri West, Mumbai',
            pincode: '400058',
            owner: 'Rajesh Kumar',
            fee: 4680,
            transactions: 18,
            lastTransaction: '2026-02-10',
            paymentId: 'PAY_001234'
        },
        {
            name: 'Green Turf Club',
            location: 'Bandra East, Mumbai',
            pincode: '400051',
            owner: 'Amit Sharma',
            fee: 3420,
            transactions: 15,
            lastTransaction: '2026-02-09',
            paymentId: 'PAY_001235'
        },
        {
            name: 'Elite Sports Center',
            location: 'Powai, Mumbai',
            pincode: '400076',
            owner: 'Priya Desai',
            fee: 2600,
            transactions: 12,
            lastTransaction: '2026-02-08',
            paymentId: 'PAY_001236'
        },
        {
            name: 'Champions Ground',
            location: 'Malad West, Mumbai',
            pincode: '400064',
            owner: 'Suresh Patel',
            fee: 2240,
            transactions: 10,
            lastTransaction: '2026-02-07',
            paymentId: 'PAY_001237'
        },
        {
            name: 'PlayZone',
            location: 'Borivali East, Mumbai',
            pincode: '400066',
            owner: 'Neha Singh',
            fee: 1350,
            transactions: 8,
            lastTransaction: '2026-02-06',
            paymentId: 'PAY_001238'
        }
    ]
};

let currentFilter = 'all';
let currentData = platformFeesData.all;
let selectedTurf = null;
let currentTransactions = [];

// Detailed transaction data for each turf
const turfTransactions = {
    'SportZone Arena': [
        {
            paymentId: 'PAY-2024-1567',
            date: '2026-02-10',
            customer: 'Rajesh Kumar',
            txnAmount: 2500,
            platformFee: 250,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1562',
            date: '2026-02-09',
            customer: 'Ananya Iyer',
            txnAmount: 2800,
            platformFee: 280,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1559',
            date: '2026-02-08',
            customer: 'Arun Kumar',
            txnAmount: 2500,
            platformFee: 250,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1558',
            date: '2026-02-07',
            customer: 'Megha Desai',
            txnAmount: 3000,
            platformFee: 300,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1557',
            date: '2026-02-06',
            customer: 'Vikram Singh',
            txnAmount: 2200,
            platformFee: 220,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1556',
            date: '2026-02-05',
            customer: 'Pooja Reddy',
            txnAmount: 2700,
            platformFee: 270,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1555',
            date: '2026-02-04',
            customer: 'Arjun Mehta',
            txnAmount: 2400,
            platformFee: 240,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1554',
            date: '2026-02-03',
            customer: 'Sneha Patel',
            txnAmount: 2900,
            platformFee: 290,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1553',
            date: '2026-02-02',
            customer: 'Rahul Sharma',
            txnAmount: 2600,
            platformFee: 260,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1552',
            date: '2026-02-01',
            customer: 'Kavita Nair',
            txnAmount: 2300,
            platformFee: 230,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1551',
            date: '2026-01-31',
            customer: 'Suresh Gupta',
            txnAmount: 2800,
            platformFee: 280,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1550',
            date: '2026-01-30',
            customer: 'Priya Joshi',
            txnAmount: 2500,
            platformFee: 250,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1549',
            date: '2026-01-29',
            customer: 'Amit Verma',
            txnAmount: 3200,
            platformFee: 320,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1548',
            date: '2026-01-28',
            customer: 'Neha Singh',
            txnAmount: 2400,
            platformFee: 240,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1547',
            date: '2026-01-27',
            customer: 'Rohan Das',
            txnAmount: 2700,
            platformFee: 270,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1546',
            date: '2026-01-26',
            customer: 'Divya Chopra',
            txnAmount: 2600,
            platformFee: 260,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1545',
            date: '2026-01-25',
            customer: 'Karan Malhotra',
            txnAmount: 2900,
            platformFee: 290,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1544',
            date: '2026-01-24',
            customer: 'Simran Kaur',
            txnAmount: 2500,
            platformFee: 250,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1543',
            date: '2026-01-23',
            customer: 'Manish Agarwal',
            txnAmount: 3100,
            platformFee: 310,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1542',
            date: '2026-01-22',
            customer: 'Ritika Bansal',
            txnAmount: 2800,
            platformFee: 280,
            status: 'completed'
        }
    ],
    'Green Turf Club': [
        {
            paymentId: 'PAY-2024-1566',
            date: '2026-02-10',
            customer: 'Priya Sharma',
            txnAmount: 1800,
            platformFee: 180,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1561',
            date: '2026-02-07',
            customer: 'Rahul Verma',
            txnAmount: 2000,
            platformFee: 200,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1568',
            date: '2026-02-05',
            customer: 'Anjali Kapoor',
            txnAmount: 1900,
            platformFee: 190,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1569',
            date: '2026-02-03',
            customer: 'Rajiv Malhotra',
            txnAmount: 2100,
            platformFee: 210,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1570',
            date: '2026-02-01',
            customer: 'Sonia Das',
            txnAmount: 1850,
            platformFee: 185,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1571',
            date: '2026-01-30',
            customer: 'Varun Reddy',
            txnAmount: 1950,
            platformFee: 195,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1572',
            date: '2026-01-28',
            customer: 'Meera Joshi',
            txnAmount: 2050,
            platformFee: 205,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1573',
            date: '2026-01-26',
            customer: 'Aryan Gupta',
            txnAmount: 1800,
            platformFee: 180,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1574',
            date: '2026-01-24',
            customer: 'Isha Verma',
            txnAmount: 1900,
            platformFee: 190,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1575',
            date: '2026-01-22',
            customer: 'Kunal Singh',
            txnAmount: 2000,
            platformFee: 200,
            status: 'completed'
        }
    ],
    'Elite Sports Center': [
        {
            paymentId: 'PAY-2024-1565',
            date: '2026-02-09',
            customer: 'Amit Patel',
            txnAmount: 1200,
            platformFee: 120,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1560',
            date: '2026-02-05',
            customer: 'Kavya Nair',
            txnAmount: 1400,
            platformFee: 140,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1576',
            date: '2026-02-04',
            customer: 'Harsh Sharma',
            txnAmount: 1300,
            platformFee: 130,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1577',
            date: '2026-02-02',
            customer: 'Tanvi Desai',
            txnAmount: 1500,
            platformFee: 150,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1578',
            date: '2026-01-31',
            customer: 'Nikhil Kumar',
            txnAmount: 1250,
            platformFee: 125,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1579',
            date: '2026-01-29',
            customer: 'Aditi Rao',
            txnAmount: 1350,
            platformFee: 135,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1580',
            date: '2026-01-27',
            customer: 'Rohit Mehta',
            txnAmount: 1450,
            platformFee: 145,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1581',
            date: '2026-01-25',
            customer: 'Shruti Pandey',
            txnAmount: 1200,
            platformFee: 120,
            status: 'completed'
        }
    ],
    'Champions Ground': [
        {
            paymentId: 'PAY-2024-1564',
            date: '2026-02-06',
            customer: 'Sneha Reddy',
            txnAmount: 3200,
            platformFee: 320,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1582',
            date: '2026-02-04',
            customer: 'Aakash Gupta',
            txnAmount: 3500,
            platformFee: 350,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1583',
            date: '2026-02-01',
            customer: 'Riya Chopra',
            txnAmount: 3100,
            platformFee: 310,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1584',
            date: '2026-01-29',
            customer: 'Sachin Jain',
            txnAmount: 3300,
            platformFee: 330,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1585',
            date: '2026-01-27',
            customer: 'Nisha Patel',
            txnAmount: 3000,
            platformFee: 300,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1586',
            date: '2026-01-25',
            customer: 'Vivek Agarwal',
            txnAmount: 3400,
            platformFee: 340,
            status: 'completed'
        }
    ],
    'PlayZone': [
        {
            paymentId: 'PAY-2024-1563',
            date: '2026-02-04',
            customer: 'Vikram Singh',
            txnAmount: 1500,
            platformFee: 150,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1587',
            date: '2026-02-02',
            customer: 'Ankit Bansal',
            txnAmount: 1600,
            platformFee: 160,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1588',
            date: '2026-01-31',
            customer: 'Pooja Kaur',
            txnAmount: 1550,
            platformFee: 155,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1589',
            date: '2026-01-28',
            customer: 'Deepak Rao',
            txnAmount: 1450,
            platformFee: 145,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1590',
            date: '2026-01-26',
            customer: 'Swati Malhotra',
            txnAmount: 1700,
            platformFee: 170,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1591',
            date: '2026-01-24',
            customer: 'Rajeev Kumar',
            txnAmount: 1500,
            platformFee: 150,
            status: 'pending'
        }
    ]
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderTurfCards(currentData);
    setupEventListeners();
    calculateTotals(currentData);
});

// Setup event listeners
function setupEventListeners() {
    // Time filter dropdown toggle
    const filterButton = document.getElementById('timeFilterButton');
    const dropdown = document.getElementById('timeFilterDropdown');
    
    filterButton.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdown.classList.toggle('show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        dropdown.classList.remove('show');
    });

    // Time filter selection
    const filterItems = document.querySelectorAll('.dropdown-item');
    filterItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Remove active class from all items
            filterItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Update selected filter text
            const filterText = this.textContent;
            document.getElementById('selectedTimeFilter').textContent = filterText;
            
            // Get filter value
            const filterValue = this.dataset.filter;
            currentFilter = filterValue;
            
            // Show/hide date range picker
            const dateRangePicker = document.getElementById('dateRangePicker');
            if (filterValue === 'custom') {
                dateRangePicker.style.display = 'flex';
            } else {
                dateRangePicker.style.display = 'none';
                applyFilter(filterValue);
            }
            
            // Close dropdown
            dropdown.classList.remove('show');
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterTurfs(searchTerm);
    });

    // Date range picker
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    startDate.addEventListener('change', applyCustomRange);
    endDate.addEventListener('change', applyCustomRange);

    // Transaction search functionality
    const transactionSearchInput = document.getElementById('transactionSearchInput');
    transactionSearchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterTransactions(searchTerm);
    });

    // Export button
    const exportButton = document.querySelector('.export-button');
    exportButton.addEventListener('click', exportReport);
}

// Apply filter
function applyFilter(filter) {
    if (filter === 'all') {
        currentData = platformFeesData.all;
    } else if (filter === 'week') {
        currentData = platformFeesData.week;
    } else if (filter === 'month') {
        currentData = platformFeesData.month;
    } else if (filter === 'year') {
        currentData = platformFeesData.year;
    }
    
    currentFilter = filter;
    calculateTotals(currentData);
    
    // If a turf is currently selected, only update its transactions
    if (selectedTurf) {
        updateTransactionsByFilter(filter);
    } else {
        // Only render turf cards if we're in the turf cards view
        renderTurfCards(currentData);
    }
}

// Update transactions based on time filter
function updateTransactionsByFilter(filter) {
    // For demo purposes, we'll filter transactions by date
    // In a real app, you'd have different transaction sets for different time periods
    const allTransactions = turfTransactions[selectedTurf] || [];
    
    let filteredTransactions = allTransactions;
    const now = new Date('2026-02-12'); // Current date from context
    
    if (filter === 'week') {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        filteredTransactions = allTransactions.filter(txn => new Date(txn.date) >= weekAgo);
    } else if (filter === 'month') {
        const monthAgo = new Date(now);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        filteredTransactions = allTransactions.filter(txn => new Date(txn.date) >= monthAgo);
    } else if (filter === 'year') {
        const yearAgo = new Date(now);
        yearAgo.setFullYear(yearAgo.getFullYear() - 1);
        filteredTransactions = allTransactions.filter(txn => new Date(txn.date) >= yearAgo);
    }
    
    currentTransactions = filteredTransactions;
    
    // Update total
    const totalFees = filteredTransactions.reduce((sum, txn) => sum + txn.platformFee, 0);
    document.getElementById('selectedTurfTotal').textContent = `₹${totalFees}`;
    
    // Update display
    const searchTerm = document.getElementById('transactionSearchInput').value.toLowerCase();
    if (searchTerm) {
        filterTransactions(searchTerm);
    } else {
        displayTransactions(filteredTransactions);
    }
}

// Apply custom date range
function applyCustomRange() {
    const startDateValue = document.getElementById('startDate').value;
    const endDateValue = document.getElementById('endDate').value;
    
    if (startDateValue && endDateValue) {
        // For demo purposes, use month data for custom range
        currentData = platformFeesData.month;
        calculateTotals(currentData);
        
        // If a turf is currently selected, filter its transactions by date range
        if (selectedTurf) {
            const allTransactions = turfTransactions[selectedTurf] || [];
            const startDate = new Date(startDateValue);
            const endDate = new Date(endDateValue);
            
            const filteredTransactions = allTransactions.filter(txn => {
                const txnDate = new Date(txn.date);
                return txnDate >= startDate && txnDate <= endDate;
            });
            
            currentTransactions = filteredTransactions;
            
            // Update total
            const totalFees = filteredTransactions.reduce((sum, txn) => sum + txn.platformFee, 0);
            document.getElementById('selectedTurfTotal').textContent = `₹${totalFees}`;
            
            // Update display
            const searchTerm = document.getElementById('transactionSearchInput').value.toLowerCase();
            if (searchTerm) {
                filterTransactions(searchTerm);
            } else {
                displayTransactions(filteredTransactions);
            }
        } else {
            // Only render turf cards if we're in the turf cards view
            renderTurfCards(currentData);
        }
    }
}

// Filter turfs by search
function filterTurfs(searchTerm) {
    if (!searchTerm) {
        renderTurfCards(currentData);
        return;
    }
    
    const filtered = currentData.filter(turf => {
        return turf.name.toLowerCase().includes(searchTerm) ||
               turf.location.toLowerCase().includes(searchTerm) ||
               turf.pincode.includes(searchTerm) ||
               turf.owner.toLowerCase().includes(searchTerm) ||
               turf.paymentId.toLowerCase().includes(searchTerm);
    });
    
    renderTurfCards(filtered);
}

// Calculate and update totals
function calculateTotals(data) {
    const totalFees = data.reduce((sum, turf) => sum + turf.fee, 0);
    const totalTransactions = data.reduce((sum, turf) => sum + turf.transactions, 0);
    
    document.getElementById('totalFees').textContent = `₹${totalFees.toLocaleString('en-IN')}`;
    document.getElementById('totalTransactions').textContent = `From ${totalTransactions} transaction${totalTransactions !== 1 ? 's' : ''}`;
}

// Render turf cards
function renderTurfCards(data) {
    const grid = document.getElementById('turfCardsGrid');
    const noResults = document.getElementById('noResults');
    
    if (data.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'flex';
        return;
    }
    
    grid.style.display = 'grid';
    noResults.style.display = 'none';
    
    grid.innerHTML = data.map(turf => `
        <div class="platform-fee-card" onclick="viewTurfDetails('${turf.name}')">
            <div class="fee-card-header">
                <div class="fee-card-title">
                    <h4 style="color: #1F2937;">${turf.name}</h4>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="5" width="14" height="10" rx="2" stroke="#9CA3AF" stroke-width="1.5" fill="none"/>
                        <line x1="3" y1="9" x2="17" y2="9" stroke="#9CA3AF" stroke-width="1.5"/>
                    </svg>
                </div>
            </div>
            <div class="fee-card-amount">₹${turf.fee.toLocaleString('en-IN')}</div>
            <div class="fee-card-transactions">${turf.transactions} transaction${turf.transactions !== 1 ? 's' : ''}</div>
        </div>
    `).join('');
}

// View turf details
function viewTurfDetails(turfName) {
    selectedTurf = turfName;
    currentTransactions = turfTransactions[turfName] || [];
    
    // Calculate total fees for this turf
    const totalFees = currentTransactions.reduce((sum, txn) => sum + txn.platformFee, 0);
    
    // Hide turf cards grid and show transaction details
    document.getElementById('turfCardsGrid').style.display = 'none';
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('transactionDetailsSection').style.display = 'block';
    
    // Update header
    document.getElementById('selectedTurfName').textContent = turfName;
    document.getElementById('selectedTurfTotal').textContent = `₹${totalFees}`;
    
    // Clear search input
    document.getElementById('transactionSearchInput').value = '';
    
    // Display transactions
    displayTransactions(currentTransactions);
}

// Close transaction details
function closeTransactionDetails() {
    document.getElementById('transactionDetailsSection').style.display = 'none';
    document.getElementById('turfCardsGrid').style.display = 'grid';
    selectedTurf = null;
    currentTransactions = [];
}

// Display transactions in table
function displayTransactions(transactions) {
    const tbody = document.getElementById('transactionsTableBody');
    
    if (transactions.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No transactions found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = transactions.map(txn => `
        <tr style="cursor: pointer; transition: background-color 0.2s;" 
            onmouseenter="this.style.backgroundColor='#F9FAFB'" 
            onmouseleave="this.style.backgroundColor=''">
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="font-weight: 500; color: #1F2937;">${txn.paymentId}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="color: #4B5563;">${txn.date}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="font-weight: 500; color: #1F2937;">${txn.customer}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0; text-align: right;">
                <div style="font-weight: 500; color: #1F2937;">₹${txn.txnAmount.toLocaleString()}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0; text-align: right;">
                <div style="font-weight: 600; color: #3B82F6; font-size: 15px;">₹${txn.platformFee.toLocaleString()}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0; text-align: center;">
                <span style="display: inline-block; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 500; text-transform: capitalize; ${
                    txn.status === 'completed' 
                        ? 'background-color: #D1FAE5; color: #059669;' 
                        : 'background-color: #FEF3C7; color: #D97706;'
                }">
                    ${txn.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
            </td>
        </tr>
    `).join('');
}

// Filter transactions by search term
function filterTransactions(searchTerm) {
    if (!searchTerm) {
        displayTransactions(currentTransactions);
        return;
    }
    
    const filtered = currentTransactions.filter(txn => 
        txn.paymentId.toLowerCase().includes(searchTerm) ||
        txn.customer.toLowerCase().includes(searchTerm) ||
        txn.date.includes(searchTerm)
    );
    
    displayTransactions(filtered);
}

// Export report
function exportReport() {
    const filterText = document.getElementById('selectedTimeFilter').textContent;
    alert(`Exporting Platform Fees Report\nFilter: ${filterText}\n\nReport will include:\n- All turfs and their platform fees\n- Transaction details\n- Summary statistics`);
}

// Toggle sidebar (mobile)
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
}
