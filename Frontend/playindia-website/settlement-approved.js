// Approved Settlements Data
const approvedSettlements = [
    {
        id: 'SET-2024-0244',
        operator: 'Green Turf Club',
        operatorId: 'OP-1002',
        ownerName: 'Amit Sharma',
        period: 'Dec 10-16, 2024',
        amount: 32580,
        dueDate: '2024-12-18',
        policy: 'percentage',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0243',
        operator: 'Sports Arena',
        operatorId: 'OP-1005',
        ownerName: 'Rajesh Kumar',
        period: 'Dec 10-16, 2024',
        amount: 28900,
        dueDate: '2024-12-18',
        policy: 'platform-fee',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0242',
        operator: 'Champions Ground',
        operatorId: 'OP-1008',
        ownerName: 'Vikram Singh',
        period: 'Dec 10-16, 2024',
        amount: 45200,
        dueDate: '2024-12-18',
        policy: 'percentage',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0241',
        operator: 'Victory Sports Complex',
        operatorId: 'OP-1012',
        ownerName: 'Sanjay Mehta',
        period: 'Dec 3-9, 2024',
        amount: 38750,
        dueDate: '2024-12-11',
        policy: 'platform-fee',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0240',
        operator: 'Elite Turf Center',
        operatorId: 'OP-1015',
        ownerName: 'Priya Patel',
        period: 'Dec 1-15, 2024',
        amount: 52800,
        dueDate: '2024-12-17',
        policy: 'percentage',
        schedule: 'bi-weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0239',
        operator: 'Premium Sports Hub',
        operatorId: 'OP-1018',
        ownerName: 'Neha Gupta',
        period: 'Dec 1-15, 2024',
        amount: 41300,
        dueDate: '2024-12-17',
        policy: 'platform-fee',
        schedule: 'bi-weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0238',
        operator: 'Urban Turf Arena',
        operatorId: 'OP-1021',
        ownerName: 'Deepak Sharma',
        period: 'December 2024',
        amount: 85000,
        dueDate: '2024-12-31',
        policy: 'monthly-rent',
        schedule: 'monthly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0237',
        operator: 'City Sports Center',
        operatorId: 'OP-1024',
        ownerName: 'Rohit Khanna',
        period: 'Dec 3-9, 2024',
        amount: 35600,
        dueDate: '2024-12-11',
        policy: 'percentage',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0236',
        operator: 'Metro Turf Ground',
        operatorId: 'OP-1027',
        ownerName: 'Ananya Das',
        period: 'Dec 10-16, 2024',
        amount: 29800,
        dueDate: '2024-12-18',
        policy: 'platform-fee',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0235',
        operator: 'Royal Sports Complex',
        operatorId: 'OP-1030',
        ownerName: 'Arjun Reddy',
        period: 'Dec 1-15, 2024',
        amount: 48900,
        dueDate: '2024-12-17',
        policy: 'percentage',
        schedule: 'bi-weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0234',
        operator: 'Star Turf Club',
        operatorId: 'OP-1033',
        ownerName: 'Kavita Joshi',
        period: 'December 2024',
        amount: 92000,
        dueDate: '2024-12-31',
        policy: 'monthly-rent',
        schedule: 'monthly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0233',
        operator: 'Grand Arena',
        operatorId: 'OP-1036',
        ownerName: 'Vivek Agarwal',
        period: 'Dec 3-9, 2024',
        amount: 33400,
        dueDate: '2024-12-11',
        policy: 'platform-fee',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0232',
        operator: 'Prime Sports Ground',
        operatorId: 'OP-1039',
        ownerName: 'Neha Gupta',
        period: 'Dec 10-16, 2024',
        amount: 42100,
        dueDate: '2024-12-18',
        policy: 'percentage',
        schedule: 'weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0231',
        operator: 'Supreme Turf Center',
        operatorId: 'OP-1042',
        ownerName: 'Ravi Shankar',
        period: 'Dec 1-15, 2024',
        amount: 39700,
        dueDate: '2024-12-17',
        policy: 'platform-fee',
        schedule: 'bi-weekly',
        status: 'approved'
    },
    {
        id: 'SET-2024-0230',
        operator: 'Excellence Sports Hub',
        operatorId: 'OP-1045',
        ownerName: 'Ajay Kapoor',
        period: 'December 2024',
        amount: 78000,
        dueDate: '2024-12-31',
        policy: 'monthly-rent',
        schedule: 'monthly',
        status: 'approved'
    }
];

// Current filter state
let currentTimeFilter = 'all';

// Filter and render settlements
function renderSettlements() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const policyFilter = document.getElementById('policyFilter').value;

    const filtered = approvedSettlements.filter(settlement => {
        const matchesSearch = settlement.operator.toLowerCase().includes(searchQuery) ||
                            settlement.id.toLowerCase().includes(searchQuery) ||
                            settlement.operatorId.toLowerCase().includes(searchQuery);
        
        const matchesPolicy = policyFilter === 'all' || settlement.policy === policyFilter;
        
        // Time filter logic based on dueDate
        let matchesTime = true;
        if (currentTimeFilter !== 'all') {
            const now = new Date();
            const settlementDate = new Date(settlement.dueDate);
            let startDate;
            
            switch (currentTimeFilter) {
                case 'week':
                    startDate = new Date(now);
                    startDate.setDate(now.getDate() - 7);
                    break;
                case 'month':
                    startDate = new Date(now);
                    startDate.setMonth(now.getMonth() - 1);
                    break;
                case 'year':
                    startDate = new Date(now);
                    startDate.setFullYear(now.getFullYear() - 1);
                    break;
                case 'custom':
                    const startDateInput = document.getElementById('startDate');
                    const endDateInput = document.getElementById('endDate');
                    if (startDateInput.value && endDateInput.value) {
                        startDate = new Date(startDateInput.value);
                        const endDate = new Date(endDateInput.value);
                        matchesTime = settlementDate >= startDate && settlementDate <= endDate;
                    }
                    return matchesSearch && matchesPolicy && matchesTime;
                default:
                    startDate = null;
            }
            
            if (startDate) {
                matchesTime = settlementDate >= startDate && settlementDate <= now;
            }
        }

        return matchesSearch && matchesPolicy && matchesTime;
    });

    const tbody = document.getElementById('settlementsTableBody');
    tbody.innerHTML = '';

    filtered.forEach(settlement => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${settlement.id}</td>
            <td>
                <div class="operator-info">
                    <span class="operator-name">${settlement.ownerName}</span>
                    <span class="operator-id">${settlement.operator}</span>
                </div>
            </td>
            <td>${settlement.period}</td>
            <td>₹${settlement.amount.toLocaleString()}</td>
            <td>${settlement.dueDate}</td>
            <td>
                <span class="policy-badge ${settlement.policy}">
                    ${getPolicyLabel(settlement.policy)}
                </span>
            </td>
            <td>
                <span class="status-badge ${settlement.status}">Approved</span>
            </td>
            <td>
                <button class="pay-btn" onclick="processPayment('${settlement.id}')">Pay Now</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Get policy label
function getPolicyLabel(policy) {
    const labels = {
        'platform-fee': 'Platform Fee',
        'percentage': 'Percentage',
        'monthly-rent': 'Monthly Rent'
    };
    return labels[policy] || policy;
}

// Process payment
function processPayment(settlementId) {
    alert(`Processing payment for settlement: ${settlementId}`);
    // Implement actual payment processing logic here
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', renderSettlements);
    document.getElementById('policyFilter').addEventListener('change', renderSettlements);
    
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
            currentTimeFilter = filterValue;
            
            // Show/hide date range picker
            const dateRangePicker = document.getElementById('dateRangePicker');
            if (filterValue === 'custom') {
                dateRangePicker.style.display = 'flex';
            } else {
                dateRangePicker.style.display = 'none';
                renderSettlements();
            }
            
            // Close dropdown
            dropdown.classList.remove('show');
        });
    });
    
    // Handle custom date range
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    startDate.addEventListener('change', function() {
        if (endDate.value) {
            renderSettlements();
        }
    });
    
    endDate.addEventListener('change', function() {
        if (startDate.value) {
            renderSettlements();
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderSettlements();
});
