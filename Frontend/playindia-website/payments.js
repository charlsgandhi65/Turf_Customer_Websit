// Transaction Data
const transactions = [
    {
        id: 'PAY-2024-1567',
        date: '2024-12-17 14:32',
        customer: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        turf: 'SportZone Arena',
        location: 'Mumbai',
        amount: 2500,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1566',
        date: '2024-12-17 13:15',
        customer: 'Priya Sharma',
        phone: '+91 98765 43211',
        turf: 'Green Turf Club',
        location: 'Bangalore',
        amount: 1800,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1565',
        date: '2024-12-17 11:45',
        customer: 'Amit Patel',
        phone: '+91 98765 43212',
        turf: 'Elite Sports Center',
        location: 'Delhi',
        amount: 1200,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1564',
        date: '2024-12-16 18:20',
        customer: 'Sneha Reddy',
        phone: '+91 98765 43213',
        turf: 'Champions Ground',
        location: 'Hyderabad',
        amount: 3200,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1563',
        date: '2024-12-16 16:55',
        customer: 'Vikram Singh',
        phone: '+91 98765 43214',
        turf: 'PlayZone',
        location: 'Pune',
        amount: 1500,
        status: 'pending'
    },
    {
        id: 'PAY-2024-1562',
        date: '2024-12-16 15:30',
        customer: 'Ananya Iyer',
        phone: '+91 98765 43215',
        turf: 'SportZone Arena',
        location: 'Mumbai',
        amount: 2800,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1561',
        date: '2024-12-16 14:10',
        customer: 'Rahul Verma',
        phone: '+91 98765 43216',
        turf: 'Green Turf Club',
        location: 'Bangalore',
        amount: 2000,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1560',
        date: '2024-12-15 19:45',
        customer: 'Kavya Nair',
        phone: '+91 98765 43217',
        turf: 'Elite Sports Center',
        location: 'Delhi',
        amount: 1400,
        status: 'completed'
    },
    {
        id: 'PAY-2024-1559',
        date: '2024-12-15 18:30',
        customer: 'Arun Kumar',
        phone: '+91 98765 43218',
        turf: 'SportZone Arena',
        location: 'Mumbai',
        amount: 2500,
        status: 'pending'
    }
];

// Display Transactions
function displayTransactions(filteredTransactions) {
    const tbody = document.getElementById('transactionsBody');
    tbody.innerHTML = '';
    
    filteredTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.style.cursor = 'pointer';
        row.style.transition = 'background-color 0.2s';
        
        row.innerHTML = `
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="font-weight: 500; color: #1F2937;">${transaction.id}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="color: #4B5563;">${transaction.date}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="font-weight: 500; color: #1F2937; margin-bottom: 2px;">${transaction.customer}</div>
                <div style="font-size: 13px; color: #9CA3AF;">${transaction.phone}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0;">
                <div style="font-weight: 500; color: #1F2937; margin-bottom: 2px;">${transaction.turf}</div>
                <div style="font-size: 13px; color: #9CA3AF;">${transaction.location}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0; text-align: right;">
                <div style="font-weight: 600; color: #1F2937; font-size: 15px;">₹${transaction.amount.toLocaleString()}</div>
            </td>
            <td style="padding: 16px 12px; border-bottom: 1px solid #F0F0F0; text-align: center;">
                <span class="status-badge ${transaction.status}" style="display: inline-block; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 500; text-transform: capitalize; ${
                    transaction.status === 'completed' 
                        ? 'background-color: #D1FAE5; color: #059669;' 
                        : 'background-color: #FEF3C7; color: #D97706;'
                }">
                    ${transaction.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
            </td>
        `;
        
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#F9FAFB';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
        
        tbody.appendChild(row);
    });
}

// Search and Filter functionality
function filterTransactions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    
    let filtered = transactions;
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(transaction => 
            transaction.id.toLowerCase().includes(searchTerm) ||
            transaction.customer.toLowerCase().includes(searchTerm) ||
            transaction.turf.toLowerCase().includes(searchTerm) ||
            transaction.location.toLowerCase().includes(searchTerm) ||
            transaction.phone.includes(searchTerm)
        );
    }
    
    // Apply status filter
    if (statusFilter) {
        filtered = filtered.filter(transaction => transaction.status === statusFilter);
    }
    
    displayTransactions(filtered);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initial display
    displayTransactions(transactions);
    
    // Search input
    document.getElementById('searchInput').addEventListener('input', filterTransactions);
    
    // Status filter
    document.getElementById('statusFilter').addEventListener('change', filterTransactions);
});

// Sidebar toggle for mobile
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Update date display
function updateDate() {
    const dateDisplay = document.querySelector('.date-display');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    dateDisplay.textContent = today.toLocaleDateString('en-US', options);
}

// Call updateDate on load
document.addEventListener('DOMContentLoaded', updateDate);
