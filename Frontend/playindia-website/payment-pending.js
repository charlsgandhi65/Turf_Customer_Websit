// Pending Payments Data
const pendingPayments = [
    {
        id: 'PAY-2024-1563',
        date: '2024-12-16',
        customer: 'Vikram Singh',
        amount: 1500,
        reason: 'Bank server timeout'
    },
    {
        id: 'PAY-2024-1559',
        date: '2024-12-15',
        customer: 'Arun Kumar',
        amount: 2500,
        reason: 'Waiting for bank confirmation'
    },
    {
        id: 'PAY-2024-1555',
        date: '2024-12-14',
        customer: 'Priya Patel',
        amount: 3200,
        reason: 'Bank verification pending'
    },
    {
        id: 'PAY-2024-1548',
        date: '2024-12-13',
        customer: 'Rahul Sharma',
        amount: 1800,
        reason: 'Customer KYC incomplete'
    },
    {
        id: 'PAY-2024-1542',
        date: '2024-12-12',
        customer: 'Sneha Reddy',
        amount: 4500,
        reason: 'Transaction amount exceeds limit'
    },
    {
        id: 'PAY-2024-1538',
        date: '2024-12-11',
        customer: 'Amit Verma',
        amount: 2100,
        reason: 'Insufficient account details'
    },
    {
        id: 'PAY-2024-1532',
        date: '2024-12-10',
        customer: 'Neha Gupta',
        amount: 3700,
        reason: 'Manual verification required'
    },
    {
        id: 'PAY-2024-1528',
        date: '2024-12-09',
        customer: 'Arjun Mehta',
        amount: 2900,
        reason: 'Payment gateway verification required'
    },
    {
        id: 'PAY-2024-1522',
        date: '2024-12-08',
        customer: 'Divya Joshi',
        amount: 1500,
        reason: 'Bank account mismatch'
    },
    {
        id: 'PAY-2024-1515',
        date: '2024-12-07',
        customer: 'Karan Singh',
        amount: 3300,
        reason: 'Pending manual approval'
    }
];

let allPayments = [...pendingPayments];
let currentFilter = 'all';

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// Format currency
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
}

// Filter payments by time
function filterPaymentsByTime(filter) {
    const now = new Date('2026-02-16');
    let filtered = [...allPayments];

    if (filter === 'week') {
        const weekAgo = new Date(now);
        weekAgo.setDate(now.getDate() - 7);
        filtered = allPayments.filter(p => new Date(p.date) >= weekAgo);
    } else if (filter === 'month') {
        const monthAgo = new Date(now);
        monthAgo.setMonth(now.getMonth() - 1);
        filtered = allPayments.filter(p => new Date(p.date) >= monthAgo);
    } else if (filter === 'year') {
        const yearAgo = new Date(now);
        yearAgo.setFullYear(now.getFullYear() - 1);
        filtered = allPayments.filter(p => new Date(p.date) >= yearAgo);
    }

    return filtered;
}

// Render pending payments table
function renderPendingTable(payments = pendingPayments) {
    const tbody = document.getElementById('pendingTableBody');
    
    if (!tbody) return;

    if (payments.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No pending payments found for the selected period.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td class="payment-id">${payment.id}</td>
            <td class="payment-date">${formatDate(payment.date)}</td>
            <td class="customer-name">${payment.customer}</td>
            <td class="payment-amount">${formatCurrency(payment.amount)}</td>
            <td>
                <div class="reason-cell">
                    <svg class="warning-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#F59E0B" stroke-width="2" fill="none"/>
                        <line x1="12" y1="7" x2="12" y2="13" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="12" cy="16" r="1" fill="#F59E0B"/>
                    </svg>
                    <span class="reason-text">${payment.reason}</span>
                </div>
            </td>
            <td>
                <button class="verify-btn" onclick="verifyPayment('${payment.id}')">Verify</button>
            </td>
        </tr>
    `).join('');
}

// Verify payment function
function verifyPayment(paymentId) {
    const payment = pendingPayments.find(p => p.id === paymentId);
    if (payment) {
        const confirmVerify = confirm(`Verify payment ${paymentId} for ${payment.customer}?\n\nAmount: ${formatCurrency(payment.amount)}\nReason: ${payment.reason}`);
        
        if (confirmVerify) {
            alert(`Payment ${paymentId} has been verified successfully!`);
            // In a real application, this would make an API call to verify the payment
            // For now, we'll just remove it from the list
            const index = pendingPayments.findIndex(p => p.id === paymentId);
            if (index > -1) {
                pendingPayments.splice(index, 1);
                allPayments = [...pendingPayments];
                const filtered = filterPaymentsByTime(currentFilter);
                renderPendingTable(filtered);
            }
        }
    }
}

// Export pending list to CSV
function exportPendingList() {
    const filtered = filterPaymentsByTime(currentFilter);
    
    if (filtered.length === 0) {
        alert('No pending payments to export');
        return;
    }

    // Create CSV content
    let csvContent = 'Payment ID,Date,Customer,Amount,Reason\n';
    
    filtered.forEach(payment => {
        csvContent += `${payment.id},${formatDate(payment.date)},${payment.customer},${formatCurrency(payment.amount)},"${payment.reason}"\n`;
    });

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `pending_payments_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderPendingTable(pendingPayments);

    // Time filter dropdown
    const timeFilterButton = document.getElementById('timeFilterButton');
    const timeFilterDropdown = document.getElementById('timeFilterDropdown');
    const selectedTimeFilter = document.getElementById('selectedTimeFilter');
    const dateRangePicker = document.getElementById('dateRangePicker');

    if (timeFilterButton && timeFilterDropdown) {
        timeFilterButton.addEventListener('click', function(e) {
            e.stopPropagation();
            timeFilterDropdown.classList.toggle('show');
        });

        document.querySelectorAll('#timeFilterDropdown .dropdown-item').forEach(item => {
            item.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                currentFilter = filter;
                
                // Update active state
                document.querySelectorAll('#timeFilterDropdown .dropdown-item').forEach(i => {
                    i.classList.remove('active');
                });
                this.classList.add('active');
                
                // Update button text
                selectedTimeFilter.textContent = this.textContent;
                
                // Show/hide date range picker
                if (filter === 'custom') {
                    dateRangePicker.style.display = 'flex';
                } else {
                    dateRangePicker.style.display = 'none';
                    const filtered = filterPaymentsByTime(filter);
                    renderPendingTable(filtered);
                }
                
                timeFilterDropdown.classList.remove('show');
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            timeFilterDropdown.classList.remove('show');
        });
    }

    // Custom date range
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    if (startDate && endDate) {
        const applyDateFilter = () => {
            if (startDate.value && endDate.value) {
                const start = new Date(startDate.value);
                const end = new Date(endDate.value);
                const filtered = allPayments.filter(p => {
                    const date = new Date(p.date);
                    return date >= start && date <= end;
                });
                renderPendingTable(filtered);
            }
        };
        
        startDate.addEventListener('change', applyDateFilter);
        endDate.addEventListener('change', applyDateFilter);
    }
});
