// Refunds Data
const refundsData = [
    {
        paymentId: 'PAY-2024-1558',
        date: '2024-12-14',
        customer: {
            name: 'Meera Das',
            phone: '+91 98765 43219',
            account: 'XXXX9900'
        },
        amount: 1800,
        reason: 'Double deduction',
        turf: {
            name: 'Green Turf Club',
            location: 'Bangalore (560095)',
            owner: 'Suresh Nair'
        },
        paymentMethod: {
            type: 'Card',
            txnId: 'CARD-REF-001'
        },
        dateTime: '2024-12-14 at 10:15'
    },
    {
        paymentId: 'PAY-2024-1557',
        date: '2024-12-14',
        customer: {
            name: 'Deepak Chopra',
            phone: '+91 98765 43220',
            account: 'XXXX8811'
        },
        amount: 1200,
        reason: 'Booking cancelled by user',
        turf: {
            name: 'SportZone Arena',
            location: 'Mumbai (400001)',
            owner: 'Rahul Sharma'
        },
        paymentMethod: {
            type: 'UPI',
            txnId: 'UPI-REF-002'
        },
        dateTime: '2024-12-14 at 09:30'
    },
    {
        paymentId: 'PAY-2024-1556',
        date: '2024-12-13',
        customer: {
            name: 'Anita Singh',
            phone: '+91 98765 43221',
            account: 'XXXX7722'
        },
        amount: 2500,
        reason: 'Service unavailable',
        turf: {
            name: 'Elite Sports Center',
            location: 'Delhi (110001)',
            owner: 'Vikram Patel'
        },
        paymentMethod: {
            type: 'Wallet',
            txnId: 'WALLET-REF-003'
        },
        dateTime: '2024-12-13 at 15:45'
    },
    {
        paymentId: 'PAY-2024-1555',
        date: '2024-12-13',
        customer: {
            name: 'Karan Mehta',
            phone: '+91 98765 43222',
            account: 'XXXX6633'
        },
        amount: 1500,
        reason: 'Wrong payment amount',
        turf: {
            name: 'Champions Ground',
            location: 'Pune (411001)',
            owner: 'Amit Desai'
        },
        paymentMethod: {
            type: 'Net Banking',
            txnId: 'NB-REF-004'
        },
        dateTime: '2024-12-13 at 11:20'
    },
    {
        paymentId: 'PAY-2024-1554',
        date: '2024-12-12',
        customer: {
            name: 'Priya Verma',
            phone: '+91 98765 43223',
            account: 'XXXX5544'
        },
        amount: 3200,
        reason: 'Weather cancellation',
        turf: {
            name: 'PlayZone',
            location: 'Bangalore (560095)',
            owner: 'Suresh Nair'
        },
        paymentMethod: {
            type: 'Card',
            txnId: 'CARD-REF-005'
        },
        dateTime: '2024-12-12 at 14:00'
    },
    {
        paymentId: 'PAY-2024-1553',
        date: '2024-12-12',
        customer: {
            name: 'Rohit Kumar',
            phone: '+91 98765 43224',
            account: 'XXXX4455'
        },
        amount: 1800,
        reason: 'Duplicate transaction',
        turf: {
            name: 'Green Turf Club',
            location: 'Bangalore (560095)',
            owner: 'Suresh Nair'
        },
        paymentMethod: {
            type: 'UPI',
            txnId: 'UPI-REF-006'
        },
        dateTime: '2024-12-12 at 08:30'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderRefundsTable();
});

// Render refunds table
function renderRefundsTable() {
    const tbody = document.getElementById('refundsTableBody');
    
    tbody.innerHTML = refundsData.map((refund, index) => `
        <tr onclick="showRefundDetails(${index})" style="cursor: pointer;">
            <td style="color: #1F2937; font-weight: 500;">${refund.paymentId}</td>
            <td style="color: #4B5563;">${refund.date}</td>
            <td style="color: #4B5563;">${refund.customer.name}</td>
            <td style="color: #1F2937; font-weight: 600;">₹${refund.amount.toLocaleString('en-IN')}</td>
            <td>
                <span style="color: #EF4444; display: flex; align-items: center; gap: 6px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/>
                        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="12" cy="15" r="1" fill="currentColor"/>
                    </svg>
                    ${refund.reason}
                </span>
            </td>
            <td>
                <button class="process-button" onclick="event.stopPropagation(); processRefund('${refund.paymentId}')" style="color: #3B82F6; background: none; border: none; font-weight: 500; cursor: pointer; font-size: 14px;">
                    Process
                </button>
            </td>
        </tr>
    `).join('');
}

// Show refund details in modal
function showRefundDetails(index) {
    const refund = refundsData[index];
    
    // Populate modal with refund details
    document.getElementById('modalAmount').textContent = `₹${refund.amount.toLocaleString('en-IN')}`;
    document.getElementById('modalReason').textContent = refund.reason;
    document.getElementById('modalCustomer').textContent = refund.customer.name;
    document.getElementById('modalCustomerPhone').textContent = refund.customer.phone;
    document.getElementById('modalCustomerAccount').textContent = `Acc: ${refund.customer.account}`;
    document.getElementById('modalTurf').textContent = refund.turf.name;
    document.getElementById('modalTurfLocation').textContent = refund.turf.location;
    document.getElementById('modalTurfOwner').textContent = `Owner: ${refund.turf.owner}`;
    document.getElementById('modalPaymentMethod').textContent = refund.paymentMethod.type;
    document.getElementById('modalTxnId').textContent = `Txn ID: ${refund.paymentMethod.txnId}`;
    document.getElementById('modalDateTime').textContent = refund.dateTime;
    
    // Show modal
    const modal = document.getElementById('refundModal');
    modal.style.display = 'flex';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeRefundModal();
        }
    };
}

// Close refund modal
function closeRefundModal() {
    document.getElementById('refundModal').style.display = 'none';
}

// Process refund (placeholder for future implementation)
function processRefund(paymentId) {
    console.log('Processing refund for:', paymentId);
    // This will be implemented later
    alert('Refund processing functionality will be implemented next.');
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeRefundModal();
    }
});
