// Processing Settlements Data
const settlementsData = {
    all: [
        {
            id: 'SET-2024-0243',
            operator: 'Elite Sports Center',
            operatorId: 'OP-1003',
            ownerName: 'Priya Patel',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 26010,
            dueDate: '2024-12-18',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 28900,
            platformFee: 2890,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8899)'
        },
        {
            id: 'SET-2024-0256',
            operator: 'Metro Sports Arena',
            operatorId: 'OP-1012',
            ownerName: 'Ananya Das',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 35400,
            dueDate: '2024-12-19',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 39333,
            platformFee: 3933,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8900)'
        },
        {
            id: 'SET-2024-0257',
            operator: 'Victory Sports Complex',
            operatorId: 'OP-1013',
            ownerName: 'Sanjay Mehta',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 42100,
            dueDate: '2024-12-20',
            policy: 'Percentage Commission',
            status: 'processing',
            schedule: 'Bi-weekly',
            totalRevenue: 46778,
            platformFee: 4678,
            transactionStatus: 'Payment verification in progress (Ref: TXN-8901)'
        },
        {
            id: 'SET-2024-0258',
            operator: 'Champions Turf Club',
            operatorId: 'OP-1014',
            ownerName: 'Vikram Singh',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 28900,
            dueDate: '2024-12-21',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 32111,
            platformFee: 3211,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8902)'
        },
        {
            id: 'SET-2024-0259',
            operator: 'PlayMax Arena',
            operatorId: 'OP-1015',
            ownerName: 'Rohit Khanna',
            city: 'Hyderabad',
            period: 'Dec 10-16, 2024',
            amount: 31250,
            dueDate: '2024-12-21',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 34722,
            platformFee: 3472,
            transactionStatus: 'Processing settlement (Ref: TXN-8903)'
        },
        {
            id: 'SET-2024-0260',
            operator: 'Urban Sports Hub',
            operatorId: 'OP-1016',
            ownerName: 'Deepak Sharma',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 38750,
            dueDate: '2024-12-22',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 43056,
            platformFee: 4306,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8904)'
        },
        {
            id: 'SET-2024-0261',
            operator: 'Golden Turf Club',
            operatorId: 'OP-1017',
            ownerName: 'Rahul Verma',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 29500,
            dueDate: '2024-12-22',
            policy: 'Percentage Commission',
            status: 'processing',
            schedule: 'Bi-weekly',
            totalRevenue: 32778,
            platformFee: 3278,
            transactionStatus: 'Payment verification in progress (Ref: TXN-8905)'
        },
        {
            id: 'SET-2024-0262',
            operator: 'Ace Sports Academy',
            operatorId: 'OP-1018',
            ownerName: 'Manoj Tiwari',
            city: 'Pune',
            period: 'Dec 10-16, 2024',
            amount: 24680,
            dueDate: '2024-12-23',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 27422,
            platformFee: 2742,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8906)'
        },
        {
            id: 'SET-2024-0263',
            operator: 'Premier Turf Arena',
            operatorId: 'OP-1019',
            ownerName: 'Ajay Kapoor',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 33900,
            dueDate: '2024-12-23',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 37667,
            platformFee: 3767,
            transactionStatus: 'Processing settlement (Ref: TXN-8907)'
        },
        {
            id: 'SET-2024-0264',
            operator: 'Skyline Sports Center',
            operatorId: 'OP-1020',
            ownerName: 'Karan Malhotra',
            city: 'Hyderabad',
            period: 'Dec 10-16, 2024',
            amount: 27890,
            dueDate: '2024-12-24',
            policy: 'Percentage Commission',
            status: 'processing',
            schedule: 'Bi-weekly',
            totalRevenue: 30989,
            platformFee: 3099,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8908)'
        },
        {
            id: 'SET-2024-0265',
            operator: 'Prime Turf Ground',
            operatorId: 'OP-1021',
            ownerName: 'Neha Gupta',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 41200,
            dueDate: '2024-12-24',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 45778,
            platformFee: 4578,
            transactionStatus: 'Payment verification in progress (Ref: TXN-8909)'
        },
        {
            id: 'SET-2024-0266',
            operator: 'Infinity Sports Club',
            operatorId: 'OP-1022',
            ownerName: 'Vivek Agarwal',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 36500,
            dueDate: '2024-12-25',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 40556,
            platformFee: 4056,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8910)'
        },
        {
            id: 'SET-2024-0267',
            operator: 'Royal Turf Arena',
            operatorId: 'OP-1023',
            ownerName: 'Arjun Reddy',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 30250,
            dueDate: '2024-12-25',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 33611,
            platformFee: 3361,
            transactionStatus: 'Processing settlement (Ref: TXN-8911)'
        },
        {
            id: 'SET-2024-0268',
            operator: 'Thunder Sports Complex',
            operatorId: 'OP-1024',
            ownerName: 'Ashok Menon',
            city: 'Pune',
            period: 'Dec 10-16, 2024',
            amount: 28300,
            dueDate: '2024-12-26',
            policy: 'Percentage Commission',
            status: 'processing',
            schedule: 'Bi-weekly',
            totalRevenue: 31444,
            platformFee: 3144,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8912)'
        },
        {
            id: 'SET-2024-0269',
            operator: 'Velocity Turf Club',
            operatorId: 'OP-1025',
            ownerName: 'Nitin Saxena',
            city: 'Hyderabad',
            period: 'Dec 10-16, 2024',
            amount: 34800,
            dueDate: '2024-12-26',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 38667,
            platformFee: 3867,
            transactionStatus: 'Payment verification in progress (Ref: TXN-8913)'
        },
        {
            id: 'SET-2024-0270',
            operator: 'Phoenix Sports Arena',
            operatorId: 'OP-1026',
            ownerName: 'Gaurav Jain',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 39600,
            dueDate: '2024-12-27',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 44000,
            platformFee: 4400,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8914)'
        },
        {
            id: 'SET-2024-0271',
            operator: 'Nexus Turf Ground',
            operatorId: 'OP-1027',
            ownerName: 'Anil Bhatia',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 32100,
            dueDate: '2024-12-27',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 35667,
            platformFee: 3567,
            transactionStatus: 'Processing settlement (Ref: TXN-8915)'
        },
        {
            id: 'SET-2024-0272',
            operator: 'Quantum Sports Hub',
            operatorId: 'OP-1028',
            ownerName: 'Vikas Chauhan',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 26900,
            dueDate: '2024-12-28',
            policy: 'Percentage Commission',
            status: 'processing',
            schedule: 'Bi-weekly',
            totalRevenue: 29889,
            platformFee: 2989,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8916)'
        },
        {
            id: 'SET-2024-0273',
            operator: 'Horizon Turf Arena',
            operatorId: 'OP-1029',
            ownerName: 'Ramesh Iyer',
            city: 'Pune',
            period: 'Dec 10-16, 2024',
            amount: 37500,
            dueDate: '2024-12-28',
            policy: 'Platform Fee',
            status: 'processing',
            schedule: 'Weekly',
            totalRevenue: 41667,
            platformFee: 4167,
            transactionStatus: 'Payment verification in progress (Ref: TXN-8917)'
        },
        {
            id: 'SET-2024-0274',
            operator: 'Galaxy Sports Center',
            operatorId: 'OP-1030',
            ownerName: 'Sudhir Parmar',
            city: 'Hyderabad',
            period: 'Dec 10-16, 2024',
            amount: 33400,
            dueDate: '2024-12-29',
            policy: 'Monthly Rent',
            status: 'processing',
            schedule: 'Monthly',
            totalRevenue: 37111,
            platformFee: 3711,
            transactionStatus: 'Bank transfer initiated (Ref: TXN-8918)'
        }
    ]
};

let currentFilter = 'all';
let currentSearchTerm = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderSettlementsTable(settlementsData.all);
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
    
    renderSettlementsTable(data);
}

// Render settlements table
function renderSettlementsTable(data) {
    const tbody = document.getElementById('settlementsTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No processing settlements found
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
                <span class="status-badge status-processing">Processing</span>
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
