// Rejected Settlements Page JavaScript

let rejectedSettlements = [];
let filteredSettlements = [];
let currentPolicy = 'all';
let currentRejectedBy = 'all';
let currentSearchTerm = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadRejectedSettlements();
    setupEventListeners();
});

// Load rejected settlements from localStorage
function loadRejectedSettlements() {
    const storedData = localStorage.getItem('rejectedSettlements');
    if (storedData) {
        rejectedSettlements = JSON.parse(storedData);
        filteredSettlements = [...rejectedSettlements];
        renderRejectedTable(rejectedSettlements);
    } else {
        renderRejectedTable([]);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Policy filter
    const policyFilter = document.getElementById('policyFilter');
    policyFilter.addEventListener('change', function() {
        currentPolicy = this.value;
        applyFilters();
    });
    
    // Rejected By filter
    const rejectedByFilter = document.getElementById('rejectedByFilter');
    rejectedByFilter.addEventListener('change', function() {
        currentRejectedBy = this.value;
        applyFilters();
    });
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        currentSearchTerm = this.value.toLowerCase();
        applyFilters();
    });
}

// Apply filters
function applyFilters() {
    let data = [...rejectedSettlements];
    
    // Filter by policy
    if (currentPolicy !== 'all') {
        const policyMap = {
            'platform-fee': 'Platform Fee',
            'percentage': 'Percentage Commission',
            'monthly-rent': 'Monthly Rent'
        };
        data = data.filter(item => item.policy === policyMap[currentPolicy]);
    }
    
    // Filter by rejected by
    if (currentRejectedBy !== 'all') {
        data = data.filter(item => item.rejectedBy === currentRejectedBy);
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        data = data.filter(item => 
            item.id.toLowerCase().includes(currentSearchTerm) ||
            item.operator.toLowerCase().includes(currentSearchTerm) ||
            item.operatorId.toLowerCase().includes(currentSearchTerm)
        );
    }
    
    filteredSettlements = data;
    renderRejectedTable(data);
}

// Render rejected settlements table
function renderRejectedTable(data) {
    const tbody = document.getElementById('rejectedTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No rejected settlements found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(settlement => {
        const rejectionDate = new Date(settlement.rejectionDate);
        const formattedDate = rejectionDate.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
        
        const truncatedReason = settlement.rejectionReason && settlement.rejectionReason.length > 50 
            ? settlement.rejectionReason.substring(0, 50) + '...' 
            : settlement.rejectionReason || 'No reason provided';
        
        return `
            <tr>
                <td style="color: #1F2937; font-weight: 500;">${settlement.id}</td>
                <td>
                    <div style="font-weight: 500; color: #1F2937;">${settlement.ownerName || settlement.operator}</div>
                    <div style="font-size: 13px; color: #9CA3AF;">${settlement.ownerName ? settlement.operator : settlement.operatorId}</div>
                </td>
                <td style="color: #4B5563;">${settlement.period}</td>
                <td style="color: #1F2937; font-weight: 600;">₹${settlement.amount.toLocaleString('en-IN')}</td>
                <td style="color: #4B5563;">${settlement.dueDate}</td>
                <td>
                    <span class="policy-badge ${getPolicyClass(settlement.policy)}">${settlement.policy}</span>
                </td>
                <td style="color: #4B5563;">${formattedDate}</td>
                <td style="color: #4B5563;">${settlement.rejectedBy}</td>
                <td style="color: #3B82F6; max-width: 250px; font-size: 13px; cursor: pointer; text-decoration: underline;" onclick="showReasonModal('${settlement.id.replace(/'/g, "\\'")}')"> ${truncatedReason}</td>
                <td>
                    <button class="details-link" onclick="viewRejectionDetails('${settlement.id}')">View Details</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Get policy badge class
function getPolicyClass(policy) {
    const policyClasses = {
        'Platform Fee': 'policy-platform',
        'Percentage Commission': 'policy-percentage',
        'Monthly Rent': 'policy-rent'
    };
    return policyClasses[policy] || '';
}

// View rejection details
function viewRejectionDetails(settlementId) {
    // Find the settlement in rejected data
    let settlement = null;
    
    for (let i = 0; i < rejectedSettlements.length; i++) {
        if (rejectedSettlements[i].id === settlementId) {
            settlement = rejectedSettlements[i];
            break;
        }
    }
    
    if (!settlement) {
        console.log('Rejected settlement not found:', settlementId);
        return;
    }
    
    // Format rejection date
    const rejectionDate = new Date(settlement.rejectionDate);
    const formattedDate = rejectionDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }) + ' ' + rejectionDate.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Populate modal with settlement details
    document.getElementById('modalAmount').textContent = `₹${settlement.amount.toLocaleString('en-IN')}`;
    document.getElementById('modalOperator').textContent = settlement.ownerName || settlement.operator;
    document.getElementById('modalOperatorId').textContent = settlement.ownerName ? settlement.operator : settlement.operatorId;
    document.getElementById('modalPeriod').textContent = settlement.period;
    document.getElementById('modalDueDate').textContent = settlement.dueDate;
    document.getElementById('modalPolicy').textContent = settlement.policy;
    document.getElementById('modalSchedule').textContent = settlement.schedule;
    document.getElementById('modalTotalRevenue').textContent = `₹${settlement.totalRevenue.toLocaleString('en-IN')}`;
    document.getElementById('modalPlatformFee').textContent = `- ₹${settlement.platformFee.toLocaleString('en-IN')}`;
    document.getElementById('modalNetPayout').textContent = `₹${settlement.amount.toLocaleString('en-IN')}`;
    document.getElementById('modalRejectedDate').textContent = formattedDate;
    document.getElementById('modalRejectedBy').textContent = settlement.rejectedBy;
    document.getElementById('modalRejectionReason').textContent = settlement.rejectionReason || 'No reason provided';
    
    // Show modal
    const modal = document.getElementById('rejectionDetailsModal');
    modal.style.display = 'flex';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeDetailsModal();
        }
    };
}

// Close details modal
function closeDetailsModal() {
    document.getElementById('rejectionDetailsModal').style.display = 'none';
}

// Show reason modal
function showReasonModal(settlementId) {
    // Find the settlement in rejected data
    let settlement = null;
    
    for (let i = 0; i < rejectedSettlements.length; i++) {
        if (rejectedSettlements[i].id === settlementId) {
            settlement = rejectedSettlements[i];
            break;
        }
    }
    
    if (!settlement) {
        console.log('Rejected settlement not found:', settlementId);
        return;
    }
    
    // Populate modal
    document.getElementById('reasonModalSettlementId').textContent = settlement.id;
    document.getElementById('reasonModalOperator').textContent = settlement.ownerName || settlement.operator;
    document.getElementById('reasonModalReason').textContent = settlement.rejectionReason || 'No reason provided';
    
    // Show modal
    const modal = document.getElementById('reasonModal');
    modal.style.display = 'flex';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeReasonModal();
        }
    };
}

// Close reason modal
function closeReasonModal() {
    document.getElementById('reasonModal').style.display = 'none';
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDetailsModal();
        closeReasonModal();
    }
});

// Export functionality (placeholder)
document.querySelector('.export-button').addEventListener('click', function() {
    if (filteredSettlements.length === 0) {
        alert('No data to export');
        return;
    }
    
    alert(`Exporting ${filteredSettlements.length} rejected settlement(s)...`);
    console.log('Export data:', filteredSettlements);
});
