// Turf Payments Data
const turfPaymentsData = {
    all: [
        {
            name: 'SportZone Arena',
            amount: 7800,
            transactions: 3
        },
        {
            name: 'Green Turf Club',
            amount: 3800,
            transactions: 2
        },
        {
            name: 'Elite Sports Center',
            amount: 2600,
            transactions: 2
        },
        {
            name: 'Champions Ground',
            amount: 3200,
            transactions: 1
        },
        {
            name: 'PlayZone',
            amount: 1500,
            transactions: 1
        }
    ],
    week: [
        {
            name: 'SportZone Arena',
            amount: 5200,
            transactions: 2
        },
        {
            name: 'Green Turf Club',
            amount: 1900,
            transactions: 1
        },
        {
            name: 'Elite Sports Center',
            amount: 1300,
            transactions: 1
        }
    ],
    month: [
        {
            name: 'SportZone Arena',
            amount: 7800,
            transactions: 3
        },
        {
            name: 'Green Turf Club',
            amount: 3800,
            transactions: 2
        },
        {
            name: 'Elite Sports Center',
            amount: 2600,
            transactions: 2
        },
        {
            name: 'Champions Ground',
            amount: 3200,
            transactions: 1
        },
        {
            name: 'PlayZone',
            amount: 1500,
            transactions: 1
        }
    ],
    year: [
        {
            name: 'SportZone Arena',
            amount: 46800,
            transactions: 18
        },
        {
            name: 'Green Turf Club',
            amount: 22800,
            transactions: 12
        },
        {
            name: 'Elite Sports Center',
            amount: 15600,
            transactions: 12
        },
        {
            name: 'Champions Ground',
            amount: 19200,
            transactions: 6
        },
        {
            name: 'PlayZone',
            amount: 9000,
            transactions: 6
        }
    ]
};

// Detailed transaction data for each turf
const turfTransactions = {
    'SportZone Arena': [
        {
            paymentId: 'PAY-2024-1567',
            date: '2026-02-10',
            customer: 'Rajesh Kumar',
            amount: 2500,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1562',
            date: '2026-02-09',
            customer: 'Ananya Iyer',
            amount: 2800,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1559',
            date: '2026-02-08',
            customer: 'Arun Kumar',
            amount: 2500,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1558',
            date: '2026-02-07',
            customer: 'Megha Desai',
            amount: 3000,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1557',
            date: '2026-02-06',
            customer: 'Vikram Singh',
            amount: 2200,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1556',
            date: '2026-02-05',
            customer: 'Pooja Reddy',
            amount: 2700,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1555',
            date: '2026-02-04',
            customer: 'Arjun Mehta',
            amount: 2400,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1554',
            date: '2026-02-03',
            customer: 'Sneha Patel',
            amount: 2900,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1553',
            date: '2026-02-02',
            customer: 'Rahul Sharma',
            amount: 2600,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1552',
            date: '2026-02-01',
            customer: 'Kavita Nair',
            amount: 2300,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1551',
            date: '2026-01-31',
            customer: 'Suresh Gupta',
            amount: 2800,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1550',
            date: '2026-01-30',
            customer: 'Priya Joshi',
            amount: 2500,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1549',
            date: '2026-01-29',
            customer: 'Amit Verma',
            amount: 3200,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1548',
            date: '2026-01-28',
            customer: 'Neha Singh',
            amount: 2400,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1547',
            date: '2026-01-27',
            customer: 'Rohan Das',
            amount: 2700,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1546',
            date: '2026-01-26',
            customer: 'Divya Chopra',
            amount: 2600,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1545',
            date: '2026-01-25',
            customer: 'Karan Malhotra',
            amount: 2900,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1544',
            date: '2026-01-24',
            customer: 'Simran Kaur',
            amount: 2500,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1543',
            date: '2026-01-23',
            customer: 'Manish Agarwal',
            amount: 3100,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1542',
            date: '2026-01-22',
            customer: 'Ritika Bansal',
            amount: 2800,
            status: 'completed'
        }
    ],
    'Green Turf Club': [
        {
            paymentId: 'PAY-2024-1566',
            date: '2026-02-10',
            customer: 'Priya Sharma',
            amount: 1800,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1561',
            date: '2026-02-07',
            customer: 'Rahul Verma',
            amount: 2000,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1568',
            date: '2026-02-05',
            customer: 'Anjali Kapoor',
            amount: 1900,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1569',
            date: '2026-02-03',
            customer: 'Rajiv Malhotra',
            amount: 2100,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1570',
            date: '2026-02-01',
            customer: 'Sonia Das',
            amount: 1850,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1571',
            date: '2026-01-30',
            customer: 'Varun Reddy',
            amount: 1950,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1572',
            date: '2026-01-28',
            customer: 'Meera Joshi',
            amount: 2050,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1573',
            date: '2026-01-26',
            customer: 'Aryan Gupta',
            amount: 1800,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1574',
            date: '2026-01-24',
            customer: 'Isha Verma',
            amount: 1900,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1575',
            date: '2026-01-22',
            customer: 'Kunal Singh',
            amount: 2000,
            status: 'completed'
        }
    ],
    'Elite Sports Center': [
        {
            paymentId: 'PAY-2024-1565',
            date: '2026-02-09',
            customer: 'Amit Patel',
            amount: 1200,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1560',
            date: '2026-02-05',
            customer: 'Kavya Nair',
            amount: 1400,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1576',
            date: '2026-02-04',
            customer: 'Harsh Sharma',
            amount: 1300,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1577',
            date: '2026-02-02',
            customer: 'Tanvi Desai',
            amount: 1500,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1578',
            date: '2026-01-31',
            customer: 'Nikhil Kumar',
            amount: 1250,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1579',
            date: '2026-01-29',
            customer: 'Aditi Rao',
            amount: 1350,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1580',
            date: '2026-01-27',
            customer: 'Rohit Mehta',
            amount: 1450,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1581',
            date: '2026-01-25',
            customer: 'Shruti Pandey',
            amount: 1200,
            status: 'completed'
        }
    ],
    'Champions Ground': [
        {
            paymentId: 'PAY-2024-1564',
            date: '2026-02-06',
            customer: 'Sneha Reddy',
            amount: 3200,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1582',
            date: '2026-02-04',
            customer: 'Aakash Gupta',
            amount: 3500,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1583',
            date: '2026-02-01',
            customer: 'Riya Chopra',
            amount: 3100,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1584',
            date: '2026-01-29',
            customer: 'Sachin Jain',
            amount: 3300,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1585',
            date: '2026-01-27',
            customer: 'Nisha Patel',
            amount: 3000,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1586',
            date: '2026-01-25',
            customer: 'Vivek Agarwal',
            amount: 3400,
            status: 'completed'
        }
    ],
    'PlayZone': [
        {
            paymentId: 'PAY-2024-1563',
            date: '2026-02-04',
            customer: 'Vikram Singh',
            amount: 1500,
            status: 'pending'
        },
        {
            paymentId: 'PAY-2024-1587',
            date: '2026-02-02',
            customer: 'Ankit Bansal',
            amount: 1600,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1588',
            date: '2026-01-31',
            customer: 'Pooja Kaur',
            amount: 1550,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1589',
            date: '2026-01-28',
            customer: 'Deepak Rao',
            amount: 1450,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1590',
            date: '2026-01-26',
            customer: 'Swati Malhotra',
            amount: 1700,
            status: 'completed'
        },
        {
            paymentId: 'PAY-2024-1591',
            date: '2026-01-24',
            customer: 'Rajeev Kumar',
            amount: 1500,
            status: 'pending'
        }
    ]
};

let currentData = turfPaymentsData.all;
let currentFilter = 'all';
let selectedTurf = null;
let currentTransactions = [];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderTurfCards(currentData);
    setupEventListeners();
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
        currentData = turfPaymentsData.all;
    } else if (filter === 'week') {
        currentData = turfPaymentsData.week;
    } else if (filter === 'month') {
        currentData = turfPaymentsData.month;
    } else if (filter === 'year') {
        currentData = turfPaymentsData.year;
    }
    
    currentFilter = filter;
    
    // If a turf is currently selected, update its transactions
    if (selectedTurf) {
        updateTransactionsByFilter(filter);
    } else {
        renderTurfCards(currentData);
    }
}

// Apply custom date range
function applyCustomRange() {
    const startDateValue = document.getElementById('startDate').value;
    const endDateValue = document.getElementById('endDate').value;
    
    if (startDateValue && endDateValue) {
        // For demo purposes, use month data for custom range
        currentData = turfPaymentsData.month;
        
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
            const totalAmount = filteredTransactions.reduce((sum, txn) => sum + txn.amount, 0);
            document.getElementById('selectedTurfTotal').textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
            
            // Update display
            const searchTerm = document.getElementById('transactionSearchInput').value.toLowerCase();
            if (searchTerm) {
                filterTransactions(searchTerm);
            } else {
                displayTransactions(filteredTransactions);
            }
        } else {
            renderTurfCards(currentData);
        }
    }
}

// Render turf payment cards
function renderTurfCards(data) {
    const grid = document.getElementById('turfPaymentsGrid');
    const noResults = document.getElementById('noResults');
    
    if (data.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'flex';
        return;
    }
    
    grid.style.display = 'grid';
    noResults.style.display = 'none';
    
    grid.innerHTML = data.map(turf => `
        <div class="turf-payment-card" onclick="viewTurfDetails('${turf.name}')" style="cursor: pointer;">
            <div class="turf-card-header">
                <h4 class="turf-card-name">${turf.name}</h4>
                <button class="copy-icon-button" onclick="event.stopPropagation(); copyTurfDetails('${turf.name}', ${turf.amount}, ${turf.transactions})" title="Copy details">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="7" y="7" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/>
                        <path d="M4 13H3C2.44772 13 2 12.5523 2 12V3C2 2.44772 2.44772 2 3 2H12C12.5523 2 13 2.44772 13 3V4" stroke="currentColor" stroke-width="1.5" fill="none"/>
                    </svg>
                </button>
            </div>
            <div class="turf-card-amount">₹${turf.amount.toLocaleString('en-IN')}</div>
            <div class="turf-card-transactions">${turf.transactions} transaction${turf.transactions !== 1 ? 's' : ''}</div>
        </div>
    `).join('');
}

// Copy turf details
function copyTurfDetails(name, amount, transactions) {
    const text = `${name}\nAmount: ₹${amount.toLocaleString('en-IN')}\nTransactions: ${transactions}`;
    
    navigator.clipboard.writeText(text).then(() => {
        // Show temporary success message
        const button = event.currentTarget;
        const originalHTML = button.innerHTML;
        button.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 6L8 14L4 10" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// View turf details
function viewTurfDetails(turfName) {
    selectedTurf = turfName;
    currentTransactions = turfTransactions[turfName] || [];
    
    // Calculate total amount for this turf
    const totalAmount = currentTransactions.reduce((sum, txn) => sum + txn.amount, 0);
    
    // Hide turf cards grid and show transaction details
    document.getElementById('turfPaymentsGrid').style.display = 'none';
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('transactionDetailsSection').style.display = 'block';
    
    // Update header
    document.getElementById('selectedTurfName').textContent = turfName;
    document.getElementById('selectedTurfTotal').textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
    
    // Clear search input
    document.getElementById('transactionSearchInput').value = '';
    
    // Display transactions
    displayTransactions(currentTransactions);
}

// Close transaction details
function closeTransactionDetails() {
    document.getElementById('transactionDetailsSection').style.display = 'none';
    document.getElementById('turfPaymentsGrid').style.display = 'grid';
    selectedTurf = null;
    currentTransactions = [];
}

// Display transactions in table
function displayTransactions(transactions) {
    const tbody = document.getElementById('transactionsTableBody');
    
    if (transactions.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: #9CA3AF;">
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
                <div style="font-weight: 600; color: #1F2937; font-size: 15px;">₹${txn.amount.toLocaleString()}</div>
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

// Update transactions based on time filter
function updateTransactionsByFilter(filter) {
    const allTransactions = turfTransactions[selectedTurf] || [];
    
    let filteredTransactions = allTransactions;
    const now = new Date('2026-02-12');
    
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
    const totalAmount = filteredTransactions.reduce((sum, txn) => sum + txn.amount, 0);
    document.getElementById('selectedTurfTotal').textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
    
    // Update display
    const searchTerm = document.getElementById('transactionSearchInput').value.toLowerCase();
    if (searchTerm) {
        filterTransactions(searchTerm);
    } else {
        displayTransactions(filteredTransactions);
    }
}

// Export report
function exportReport() {
    const filterText = document.getElementById('selectedTimeFilter').textContent;
    alert(`Exporting Total Payments Report\nFilter: ${filterText}\n\nReport will include:\n- All turf payments\n- Transaction counts\n- Summary statistics`);
}
