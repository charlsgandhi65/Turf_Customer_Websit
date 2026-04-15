// Settlements Data
const settlementsData = [
    {
        id: 'SET-2024-0245',
        operator: 'SportZone Arena',
        netPayout: 43650,
        status: 'pending'
    },
    {
        id: 'SET-2024-0244',
        operator: 'Green Turf Club',
        netPayout: 32580,
        status: 'approved'
    },
    {
        id: 'SET-2024-0243',
        operator: 'Elite Sports Center',
        netPayout: 26010,
        status: 'processing'
    },
    {
        id: 'SET-2024-0242',
        operator: 'Champions Ground',
        netPayout: 37890,
        status: 'completed'
    },
    {
        id: 'SET-2024-0241',
        operator: 'PlayZone',
        netPayout: 20160,
        status: 'completed'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderSettlementsTable(settlementsData);
});

// Render settlements table
function renderSettlementsTable(data) {
    const tbody = document.getElementById('settlementsTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No settlements found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(settlement => {
        const statusClass = `status-${settlement.status}`;
        const statusText = getStatusText(settlement.status);
        
        return `
            <tr>
                <td class="settlement-id">${settlement.id}</td>
                <td class="settlement-operator">${settlement.operator}</td>
                <td class="settlement-payout">₹${settlement.netPayout.toLocaleString('en-IN')}</td>
                <td>
                    <span class="settlement-status ${statusClass}">${statusText}</span>
                </td>
                <td class="settlement-action">
                    <a href="#" class="view-link" onclick="viewSettlement('${settlement.id}'); return false;">View</a>
                </td>
            </tr>
        `;
    }).join('');
}

// Get status display text
function getStatusText(status) {
    const statusMap = {
        'pending': 'Approval to be Done',
        'approved': 'Approved',
        'processing': 'Processing',
        'completed': 'Completed'
    };
    return statusMap[status] || status;
}

// View settlement type (from cards)
function viewSettlementType(type) {
    const filtered = settlementsData.filter(s => {
        if (type === 'pending') return s.status === 'pending';
        if (type === 'approved') return s.status === 'approved';
        if (type === 'processing') return s.status === 'processing';
        if (type === 'completed') return s.status === 'completed';
        return true;
    });
    
    renderSettlementsTable(filtered);
    
    // Scroll to table
    document.querySelector('.settlements-section').scrollIntoView({ behavior: 'smooth' });
}

// View individual settlement
function viewSettlement(id) {
    const settlement = settlementsData.find(s => s.id === id);
    if (settlement) {
        alert(`Settlement Details\n\nID: ${settlement.id}\nOperator: ${settlement.operator}\nNet Payout: ₹${settlement.netPayout.toLocaleString('en-IN')}\nStatus: ${getStatusText(settlement.status)}`);
        
        // In a real application, this would navigate to a detail page
        // window.location.href = `settlement-details.html?id=${id}`;
    }
}
