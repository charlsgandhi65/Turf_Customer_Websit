// Settlement Approvals Data - with city information
const settlementsData = {
    all: [
        {
            id: 'SET-2024-0245',
            ownerName: 'Rajesh Kumar',
            operator: 'SportZone Arena',
            operatorId: 'OP-1001',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 43650,
            dueDate: '2024-12-18',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 48500,
            platformFee: 4850,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0246',
            ownerName: 'Amit Sharma',
            operator: 'Green Turf Club',
            operatorId: 'OP-1002',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 32580,
            dueDate: '2024-12-18',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 36200,
            platformFee: 3620,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0247',
            ownerName: 'Priya Patel',
            operator: 'Elite Sports Center',
            operatorId: 'OP-1003',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 26010,
            dueDate: '2024-12-19',
            policy: 'Percentage Commission',
            status: 'pending',
            schedule: 'Bi-weekly',
            totalRevenue: 28900,
            platformFee: 2890,
            transactionStatus: 'Awaiting approval'
        },
        {
            id: 'SET-2024-0248',
            ownerName: 'Vikram Singh',
            operator: 'Champions Ground',
            operatorId: 'OP-1004',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 37890,
            dueDate: '2024-12-19',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 42100,
            platformFee: 4210,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0249',
            ownerName: 'Neha Gupta',
            operator: 'PlayZone',
            operatorId: 'OP-1005',
            city: 'Pune',
            period: 'Dec 10-16, 2024',
            amount: 20160,
            dueDate: '2024-12-20',
            policy: 'Monthly Rent',
            status: 'pending',
            schedule: 'Monthly',
            totalRevenue: 22400,
            platformFee: 2240,
            transactionStatus: 'Processing payment'
        },
        {
            id: 'SET-2024-0250',
            ownerName: 'Sanjay Mehta',
            operator: 'Victory Sports Hub',
            operatorId: 'OP-1006',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 28500,
            dueDate: '2024-12-20',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 31667,
            platformFee: 3167,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0251',
            ownerName: 'Kavita Joshi',
            operator: 'Star Turf Arena',
            operatorId: 'OP-1007',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 35200,
            dueDate: '2024-12-21',
            policy: 'Percentage Commission',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 39111,
            platformFee: 3911,
            transactionStatus: 'Awaiting approval'
        },
        {
            id: 'SET-2024-0252',
            ownerName: 'Rahul Verma',
            operator: 'Fitness Ground Plus',
            operatorId: 'OP-1008',
            city: 'Bangalore',
            period: 'Dec 10-16, 2024',
            amount: 19800,
            dueDate: '2024-12-21',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Bi-weekly',
            totalRevenue: 22000,
            platformFee: 2200,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0253',
            ownerName: 'Ananya Das',
            operator: 'Metro Sports Complex',
            operatorId: 'OP-1009',
            city: 'Hyderabad',
            period: 'Dec 10-16, 2024',
            amount: 41250,
            dueDate: '2024-12-22',
            policy: 'Monthly Rent',
            status: 'pending',
            schedule: 'Monthly',
            totalRevenue: 45833,
            platformFee: 4583,
            transactionStatus: 'Processing payment'
        },
        {
            id: 'SET-2024-0254',
            ownerName: 'Arjun Reddy',
            operator: 'Pro Turf Academy',
            operatorId: 'OP-1010',
            city: 'Delhi',
            period: 'Dec 10-16, 2024',
            amount: 30900,
            dueDate: '2024-12-22',
            policy: 'Platform Fee',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 34333,
            platformFee: 3433,
            transactionStatus: 'Pending bank processing'
        },
        {
            id: 'SET-2024-0255',
            ownerName: 'Suresh Nair',
            operator: 'Mumbai Arena Plus',
            operatorId: 'OP-1011',
            city: 'Mumbai',
            period: 'Dec 10-16, 2024',
            amount: 30880,
            dueDate: '2024-12-18',
            policy: 'Percentage Commission',
            status: 'pending',
            schedule: 'Weekly',
            totalRevenue: 34311,
            platformFee: 3431,
            transactionStatus: 'Pending bank processing'
        }
    ],
    week: [],
    month: [],
    year: []
};

// Current city and filters
let currentCity = '';
let currentFilter = 'all';
let currentPolicy = 'all';
let currentSearchTerm = '';

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Get city from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    currentCity = urlParams.get('city') || '';
    
    // Update page title with city name
    if (currentCity) {
        document.getElementById('cityTitle').textContent = `${currentCity} - Approvals to be Done`;
        document.getElementById('citySubtitle').textContent = `Settlement approvals for ${currentCity}`;
    }
    
    // Populate time-based arrays
    populateTimeBasedData();
    
    // Render initial data
    renderSettlementsTable(getFilteredData());
    setupEventListeners();
});

// Populate time-based data arrays
function populateTimeBasedData() {
    // No longer needed - filtering is done dynamically in getFilteredData()
}

// Get filtered data by city and time period
function getFilteredData() {
    let data = settlementsData.all;
    
    // Filter by time period
    if (currentFilter !== 'all') {
        const now = new Date();
        let startDate;
        
        switch (currentFilter) {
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
            default:
                startDate = null;
        }
        
        if (startDate) {
            data = data.filter(item => {
                const itemDate = new Date(item.dueDate);
                return itemDate >= startDate && itemDate <= now;
            });
        }
    }
    
    // Filter by city
    if (currentCity) {
        data = data.filter(item => item.city === currentCity);
    }
    
    return data;
}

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
            
            applyFilters();
            dropdown.classList.remove('show');
        });
    });
    
    // Policy filter
    const policyFilter = document.getElementById('policyFilter');
    policyFilter.addEventListener('change', function() {
        currentPolicy = this.value;
        applyFilters();
    });
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        currentSearchTerm = this.value.toLowerCase();
        applyFilters();
    });
    
    // Rejected Settlements button
    const rejectedButton = document.getElementById('rejectedButton');
    rejectedButton.addEventListener('click', function() {
        // Navigate to rejected settlements view
        window.location.href = 'rejected-settlements.html';
    });
    
    // Select all checkbox
    const selectAll = document.getElementById('selectAll');
    selectAll.addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('.row-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
    });
}

// Apply filters
function applyFilters() {
    let data = getFilteredData();
    
    // Filter by policy
    if (currentPolicy !== 'all') {
        const policyMap = {
            'platform-fee': 'Platform Fee',
            'percentage': 'Percentage Commission',
            'monthly-rent': 'Monthly Rent'
        };
        data = data.filter(item => item.policy === policyMap[currentPolicy]);
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        data = data.filter(item => 
            item.id.toLowerCase().includes(currentSearchTerm) ||
            item.ownerName.toLowerCase().includes(currentSearchTerm) ||
            item.operator.toLowerCase().includes(currentSearchTerm)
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
                <td colspan="9" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No settlements found for this city
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(settlement => `
        <tr>
            <td>
                <input type="checkbox" class="row-checkbox checkbox-input"/>
            </td>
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
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    <span class="status-badge status-pending">Approval to be Done</span>
                    <button class="reject-button" onclick="rejectSettlement('${settlement.id}')" style="padding: 4px 12px; background-color: #FEE2E2; color: #991B1B; border: none; border-radius: 6px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.backgroundColor='#FECACA'" onmouseout="this.style.backgroundColor='#FEE2E2'">Reject</button>
                </div>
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

// View settlement details (placeholder)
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
    document.getElementById('modalOperator').textContent = settlement.operator;
    document.getElementById('modalOperatorId').textContent = settlement.operatorId;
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

// Reject settlement - opens modal
let currentRejectionId = null;

function rejectSettlement(settlementId) {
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
    
    // Store current rejection ID
    currentRejectionId = settlementId;
    
    // Populate modal with settlement info
    document.getElementById('rejectionSettlementId').textContent = settlementId;
    document.getElementById('rejectionOperator').textContent = settlement.operator;
    document.getElementById('rejectionReason').value = '';
    
    // Show modal
    const modal = document.getElementById('rejectionModal');
    modal.style.display = 'flex';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeRejectionModal();
        }
    };
}

// Close rejection modal
function closeRejectionModal() {
    document.getElementById('rejectionModal').style.display = 'none';
    currentRejectionId = null;
}

// Submit rejection
function submitRejection() {
    const reason = document.getElementById('rejectionReason').value.trim();
    
    if (!reason) {
        alert('Please provide a reason for rejection.');
        return;
    }
    
    if (!currentRejectionId) {
        alert('Error: No settlement selected.');
        return;
    }
    
    // Find the settlement data
    let settlement = null;
    const allData = settlementsData.all;
    
    for (let i = 0; i < allData.length; i++) {
        if (allData[i].id === currentRejectionId) {
            settlement = allData[i];
            break;
        }
    }
    
    if (!settlement) {
        alert('Error: Settlement not found.');
        return;
    }
    
    // Create rejection record
    const rejectionData = {
        ...settlement,
        rejectionReason: reason,
        rejectionDate: new Date().toISOString(),
        rejectedBy: 'Admin User'
    };
    
    // Get existing rejections from localStorage
    let rejectedSettlements = JSON.parse(localStorage.getItem('rejectedSettlements') || '[]');
    
    // Add new rejection
    rejectedSettlements.push(rejectionData);
    
    // Save to localStorage
    localStorage.setItem('rejectedSettlements', JSON.stringify(rejectedSettlements));
    
    // Remove the rejected settlement from settlementsData
    for (let key in settlementsData) {
        settlementsData[key] = settlementsData[key].filter(item => item.id !== currentRejectionId);
    }
    
    // Close modal
    closeRejectionModal();
    
    // Show success message
    alert(`Settlement ${currentRejectionId} has been rejected successfully.`);
    
    // Refresh the table to remove the rejected settlement
    applyFilters();
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeRejectionModal();
    }
});

// Handle time filter dropdown and custom range
document.addEventListener('DOMContentLoaded', function() {
    const timeFilterButton = document.getElementById('timeFilterButton');
    const timeFilterDropdown = document.getElementById('timeFilterDropdown');
    const filterItems = document.querySelectorAll('.dropdown-item');
    const dateRangePicker = document.getElementById('dateRangePicker');
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    // Toggle dropdown
    timeFilterButton.addEventListener('click', function(e) {
        e.stopPropagation();
        timeFilterDropdown.classList.toggle('show');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        timeFilterDropdown.classList.remove('show');
    });
    
    // Handle filter selection
    filterItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Remove active class from all items
            filterItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Update button text
            const filterText = this.textContent;
            document.getElementById('selectedTimeFilter').textContent = filterText;
            
            // Get filter value
            const filterValue = this.dataset.filter;
            currentFilter = filterValue;
            
            // Show/hide date range picker
            if (filterValue === 'custom') {
                dateRangePicker.style.display = 'flex';
            } else {
                dateRangePicker.style.display = 'none';
                applyFilters();
            }
            
            // Close dropdown
            timeFilterDropdown.classList.remove('show');
        });
    });
    
    // Handle custom date range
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
});

