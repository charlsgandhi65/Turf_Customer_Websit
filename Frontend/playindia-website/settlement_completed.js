// Completed Settlements Data
const settlementsData = {
    all: [
        {
            id: 'SET-2024-0242',
            operator: 'Champions Ground',
            operatorId: 'OP-1004',
            ownerName: 'Vikram Singh',
            city: 'Mumbai',
            period: 'Dec 3-9, 2024',
            amount: 37890,
            dueDate: '2024-12-11',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 42100,
            platformFee: 4210,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-1234)'
        },
        {
            id: 'SET-2024-0241',
            operator: 'PlayZone',
            operatorId: 'OP-1005',
            ownerName: 'Neha Gupta',
            city: 'Delhi',
            period: 'Dec 3-9, 2024',
            amount: 20160,
            dueDate: '2024-12-11',
            policy: 'Percentage Commission',
            status: 'completed',
            schedule: 'Bi-weekly',
            totalRevenue: 22400,
            platformFee: 2240,
            transactionStatus: 'Completed via IMPS (Ref: IMPS-5678)'
        },
        {
            id: 'SET-2024-0240',
            operator: 'SportZone Arena',
            operatorId: 'OP-1001',
            ownerName: 'Rajesh Kumar',
            city: 'Bangalore',
            period: 'Dec 3-9, 2024',
            amount: 46080,
            dueDate: '2024-12-11',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 51200,
            platformFee: 5120,
            transactionStatus: 'Completed via RTGS (Ref: RTGS-9012)'
        },
        {
            id: 'SET-2024-0239',
            operator: 'Elite Sports Arena',
            operatorId: 'OP-1002',
            ownerName: 'Priya Patel',
            city: 'Mumbai',
            period: 'Nov 26-Dec 2, 2024',
            amount: 32400,
            dueDate: '2024-12-04',
            policy: 'Monthly Rent',
            status: 'completed',
            schedule: 'Monthly',
            totalRevenue: 36000,
            platformFee: 3600,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-3456)'
        },
        {
            id: 'SET-2024-0238',
            operator: 'Metro Sports Hub',
            operatorId: 'OP-1006',
            ownerName: 'Ananya Das',
            city: 'Pune',
            period: 'Nov 26-Dec 2, 2024',
            amount: 28800,
            dueDate: '2024-12-05',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 32000,
            platformFee: 3200,
            transactionStatus: 'Completed via UPI (Ref: UPI-7890)'
        },
        {
            id: 'SET-2024-0237',
            operator: 'Victory Turf Club',
            operatorId: 'OP-1007',
            ownerName: 'Sanjay Mehta',
            city: 'Hyderabad',
            period: 'Nov 26-Dec 2, 2024',
            amount: 39600,
            dueDate: '2024-12-06',
            policy: 'Percentage Commission',
            status: 'completed',
            schedule: 'Bi-weekly',
            totalRevenue: 44000,
            platformFee: 4400,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-2345)'
        },
        {
            id: 'SET-2024-0236',
            operator: 'Prime Sports Arena',
            operatorId: 'OP-1008',
            ownerName: 'Neha Gupta',
            city: 'Delhi',
            period: 'Nov 19-25, 2024',
            amount: 25200,
            dueDate: '2024-11-27',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 28000,
            platformFee: 2800,
            transactionStatus: 'Completed via IMPS (Ref: IMPS-6789)'
        },
        {
            id: 'SET-2024-0235',
            operator: 'Golden Sports Complex',
            operatorId: 'OP-1009',
            ownerName: 'Rahul Verma',
            city: 'Bangalore',
            period: 'Nov 19-25, 2024',
            amount: 43200,
            dueDate: '2024-11-28',
            policy: 'Monthly Rent',
            status: 'completed',
            schedule: 'Monthly',
            totalRevenue: 48000,
            platformFee: 4800,
            transactionStatus: 'Completed via RTGS (Ref: RTGS-1234)'
        },
        {
            id: 'SET-2024-0234',
            operator: 'Urban Play Arena',
            operatorId: 'OP-1010',
            ownerName: 'Deepak Sharma',
            city: 'Mumbai',
            period: 'Nov 19-25, 2024',
            amount: 36000,
            dueDate: '2024-11-29',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 40000,
            platformFee: 4000,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-5678)'
        },
        {
            id: 'SET-2024-0233',
            operator: 'Ace Turf Center',
            operatorId: 'OP-1011',
            ownerName: 'Manoj Tiwari',
            city: 'Pune',
            period: 'Nov 19-25, 2024',
            amount: 30600,
            dueDate: '2024-11-30',
            policy: 'Percentage Commission',
            status: 'completed',
            schedule: 'Bi-weekly',
            totalRevenue: 34000,
            platformFee: 3400,
            transactionStatus: 'Completed via UPI (Ref: UPI-9012)'
        },
        {
            id: 'SET-2024-0232',
            operator: 'Champions Sports Hub',
            operatorId: 'OP-1012',
            ownerName: 'Vikram Singh',
            city: 'Hyderabad',
            period: 'Nov 12-18, 2024',
            amount: 27000,
            dueDate: '2024-11-20',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 30000,
            platformFee: 3000,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-3456)'
        },
        {
            id: 'SET-2024-0231',
            operator: 'Supreme Turf Arena',
            operatorId: 'OP-1013',
            ownerName: 'Ravi Shankar',
            city: 'Delhi',
            period: 'Nov 12-18, 2024',
            amount: 41400,
            dueDate: '2024-11-21',
            policy: 'Monthly Rent',
            status: 'completed',
            schedule: 'Monthly',
            totalRevenue: 46000,
            platformFee: 4600,
            transactionStatus: 'Completed via IMPS (Ref: IMPS-7890)'
        },
        {
            id: 'SET-2024-0230',
            operator: 'Elite Play Zone',
            operatorId: 'OP-1014',
            ownerName: 'Priya Patel',
            city: 'Bangalore',
            period: 'Nov 12-18, 2024',
            amount: 33750,
            dueDate: '2024-11-22',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 37500,
            platformFee: 3750,
            transactionStatus: 'Completed via RTGS (Ref: RTGS-2345)'
        },
        {
            id: 'SET-2024-0229',
            operator: 'Victory Sports Center',
            operatorId: 'OP-1015',
            ownerName: 'Sanjay Mehta',
            city: 'Mumbai',
            period: 'Nov 5-11, 2024',
            amount: 38700,
            dueDate: '2024-11-13',
            policy: 'Percentage Commission',
            status: 'completed',
            schedule: 'Bi-weekly',
            totalRevenue: 43000,
            platformFee: 4300,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-6789)'
        },
        {
            id: 'SET-2024-0228',
            operator: 'Prime Turf Club',
            operatorId: 'OP-1016',
            ownerName: 'Neha Gupta',
            city: 'Pune',
            period: 'Nov 5-11, 2024',
            amount: 29250,
            dueDate: '2024-11-14',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 32500,
            platformFee: 3250,
            transactionStatus: 'Completed via UPI (Ref: UPI-1234)'
        },
        {
            id: 'SET-2024-0227',
            operator: 'Golden Play Arena',
            operatorId: 'OP-1017',
            ownerName: 'Rahul Verma',
            city: 'Hyderabad',
            period: 'Nov 5-11, 2024',
            amount: 44550,
            dueDate: '2024-11-15',
            policy: 'Monthly Rent',
            status: 'completed',
            schedule: 'Monthly',
            totalRevenue: 49500,
            platformFee: 4950,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-5678)'
        },
        {
            id: 'SET-2024-0226',
            operator: 'Metro Turf Complex',
            operatorId: 'OP-1018',
            ownerName: 'Ananya Das',
            city: 'Delhi',
            period: 'Oct 29-Nov 4, 2024',
            amount: 31500,
            dueDate: '2024-11-06',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 35000,
            platformFee: 3500,
            transactionStatus: 'Completed via IMPS (Ref: IMPS-9012)'
        },
        {
            id: 'SET-2024-0225',
            operator: 'Urban Sports Arena',
            operatorId: 'OP-1019',
            ownerName: 'Deepak Sharma',
            city: 'Bangalore',
            period: 'Oct 29-Nov 4, 2024',
            amount: 35100,
            dueDate: '2024-11-07',
            policy: 'Percentage Commission',
            status: 'completed',
            schedule: 'Bi-weekly',
            totalRevenue: 39000,
            platformFee: 3900,
            transactionStatus: 'Completed via RTGS (Ref: RTGS-3456)'
        },
        {
            id: 'SET-2024-0224',
            operator: 'Ace Sports Hub',
            operatorId: 'OP-1020',
            ownerName: 'Manoj Tiwari',
            city: 'Mumbai',
            period: 'Oct 29-Nov 4, 2024',
            amount: 40500,
            dueDate: '2024-11-08',
            policy: 'Platform Fee',
            status: 'completed',
            schedule: 'Weekly',
            totalRevenue: 45000,
            platformFee: 4500,
            transactionStatus: 'Completed via NEFT (Ref: NEFT-7890)'
        },
        {
            id: 'SET-2024-0223',
            operator: 'Supreme Play Zone',
            operatorId: 'OP-1021',
            ownerName: 'Ravi Shankar',
            city: 'Pune',
            period: 'Oct 22-28, 2024',
            amount: 26100,
            dueDate: '2024-10-30',
            policy: 'Monthly Rent',
            status: 'completed',
            schedule: 'Monthly',
            totalRevenue: 29000,
            platformFee: 2900,
            transactionStatus: 'Completed via UPI (Ref: UPI-2345)'
        }
    ]
};

let currentFilter = 'all';
let currentSearchTerm = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderTable(settlementsData.all);
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Time filter dropdown
    const filterButton = document.getElementById('timeFilterButton');
    const dropdown = document.getElementById('timeFilterDropdown');
    
    filterButton.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', function() {
        dropdown.classList.remove('show');
    });
    
    const filterItems = document.querySelectorAll('.dropdown-item');
    filterItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            
            filterItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const filterText = this.textContent;
            document.getElementById('selectedTimeFilter').textContent = filterText;
            
            const filterValue = this.dataset.filter;
            currentFilter = filterValue;
            
            // Show/hide date range picker
            const dateRangePicker = document.getElementById('dateRangePicker');
            if (filterValue === 'custom') {
                dateRangePicker.style.display = 'flex';
            } else {
                dateRangePicker.style.display = 'none';
                applyFilters();
            }
            
            dropdown.classList.remove('show');
        });
    });
    
    // Custom date range
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    startDate.addEventListener('change', function() {
        if (endDate.value) {
            applyFilters();
        }
    });
    
    endDate.addEventListener('change', function() {
        if (startDate.value) {
            applyFilters();
        }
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
    let data = [...settlementsData.all];
    
    // Filter by search term
    if (currentSearchTerm) {
        data = data.filter(item => 
            item.id.toLowerCase().includes(currentSearchTerm) ||
            item.operator.toLowerCase().includes(currentSearchTerm) ||
            item.operatorId.toLowerCase().includes(currentSearchTerm)
        );
    }
    
    renderTable(data);
}

// Render settlements table
function renderTable(data) {
    const tbody = document.getElementById('settlementsTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No completed settlements found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(settlement => `
        <tr>
            <td style="color: #1F2937; font-weight: 500;">${settlement.id}</td>
            <td>
                <div style="font-weight: 500; color: #1F2937;">${settlement.ownerName}</div>
                <div style="font-size: 13px; color: #9CA3AF;">${settlement.operator}</div>
            </td>
            <td style="color: #4B5563;">${settlement.period}</td>
            <td style="color: #1F2937; font-weight: 600;">₹${settlement.amount.toLocaleString('en-IN')}</td>
            <td style="color: #4B5563;">${settlement.dueDate}</td>
            <td>
                <span class="policy-badge ${getPolicyClass(settlement.policy)}">${settlement.policy}</span>
            </td>
            <td>
                <span class="status-badge status-completed">Completed</span>
            </td>
            <td>
                <button class="details-link" onclick="viewDetails('${settlement.id}')">Details</button>
            </td>
        </tr>
    `).join('');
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

// View settlement details
function viewDetails(settlementId) {
    // Find the settlement in all data
    let settlement = null;
    const allData = settlementsData.all;
    
    for (let i = 0; i < allData.length; i++) {
        if (allData[i].id === settlementId) {
            settlement = allData[i];
            break;
        }
    }
    
    if (!settlement) {
        console.log('Settlement not found:', settlementId);
        return;
    }
    
    // Populate modal with settlement details
    document.getElementById('modalAmount').textContent = `₹${settlement.amount.toLocaleString('en-IN')}`;
    document.getElementById('modalOperator').textContent = settlement.ownerName;
    document.getElementById('modalOperatorId').textContent = settlement.operator;
    document.getElementById('modalPeriod').textContent = settlement.period;
    document.getElementById('modalDueDate').textContent = settlement.dueDate;
    document.getElementById('modalPolicy').textContent = settlement.policy;
    document.getElementById('modalSchedule').textContent = settlement.schedule;
    document.getElementById('modalTotalRevenue').textContent = `₹${settlement.totalRevenue.toLocaleString('en-IN')}`;
    document.getElementById('modalPlatformFee').textContent = `- ₹${settlement.platformFee.toLocaleString('en-IN')}`;
    document.getElementById('modalNetPayout').textContent = `₹${settlement.amount.toLocaleString('en-IN')}`;
    document.getElementById('modalTransactionStatus').textContent = settlement.transactionStatus;
    
    // Show modal
    const modal = document.getElementById('settlementModal');
    modal.style.display = 'flex';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    };
}

// Close modal
function closeModal() {
    document.getElementById('settlementModal').style.display = 'none';
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});
