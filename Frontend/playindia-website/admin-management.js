// Admin Management Data
const adminsData = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        initial: 'R',
        email: 'rajesh@turfbook.com',
        role: 'Super Admin',
        status: 'active',
        lastLogin: '2024-12-17 09:30'
    },
    {
        id: 2,
        name: 'Priya Sharma',
        initial: 'P',
        email: 'priya@turfbook.com',
        role: 'Finance Manager',
        status: 'active',
        lastLogin: '2024-12-16 18:45'
    },
    {
        id: 3,
        name: 'Amit Verma',
        initial: 'A',
        email: 'amit@turfbook.com',
        role: 'Support Admin',
        status: 'active',
        lastLogin: '2024-12-17 08:15'
    },
    {
        id: 4,
        name: 'Sneha Reddy',
        initial: 'S',
        email: 'sneha@turfbook.com',
        role: 'Finance Manager',
        status: 'inactive',
        lastLogin: '2024-11-28 14:20'
    }
];

const auditLogsData = [
    {
        id: 1,
        timestamp: '2024-12-17 14:35:22',
        admin: 'Rajesh Kumar',
        adminInitial: 'R',
        action: 'Approved Settlement',
        details: 'SET-2024-0244 for ₹32,580',
        ipAddress: '192.168.1.100'
    },
    {
        id: 2,
        timestamp: '2024-12-17 13:20:15',
        admin: 'Priya Sharma',
        adminInitial: 'P',
        action: 'Updated Platform Fee',
        details: 'Changed from 8% to 10%',
        ipAddress: '192.168.1.105'
    },
    {
        id: 3,
        timestamp: '2024-12-17 11:45:33',
        admin: 'Amit Verma',
        adminInitial: 'A',
        action: 'Created Admin User',
        details: 'New support admin: support@turfbook.com',
        ipAddress: '192.168.1.110'
    },
    {
        id: 4,
        timestamp: '2024-12-16 18:50:44',
        admin: 'Rajesh Kumar',
        adminInitial: 'R',
        action: 'Processed Payout',
        details: 'SET-2024-0242 for ₹37,890',
        ipAddress: '192.168.1.100'
    },
    {
        id: 5,
        timestamp: '2024-12-16 16:30:12',
        admin: 'Priya Sharma',
        adminInitial: 'P',
        action: 'Updated Refund Policy',
        details: 'Changed cancellation window to 24 hours',
        ipAddress: '192.168.1.105'
    },
    {
        id: 6,
        timestamp: '2024-12-16 14:15:55',
        admin: 'Rajesh Kumar',
        adminInitial: 'R',
        action: 'Deactivated Admin User',
        details: 'Deactivated: sneha@turfbook.com',
        ipAddress: '192.168.1.100'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    renderAdminTable(adminsData);
    renderAuditTable(auditLogsData);
    setupSearchFilters();
});

// Initialize Tabs
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
}

// Render Admin Table
function renderAdminTable(data) {
    const tbody = document.getElementById('adminTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No admin users found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(admin => `
        <tr>
            <td>
                <div class="admin-info">
                    <div class="admin-avatar">${admin.initial}</div>
                    <div class="admin-name">${admin.name}</div>
                </div>
            </td>
            <td>
                <div class="admin-email">${admin.email}</div>
            </td>
            <td>
                <div class="role-badge">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 1L10.09 5.26L15 6.27L11.5 9.14L12.18 14.02L8 11.77L3.82 14.02L4.5 9.14L1 6.27L5.91 5.26L8 1Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
                    </svg>
                    ${admin.role}
                </div>
            </td>
            <td>
                <span class="status-badge ${admin.status === 'active' ? 'status-active' : 'status-inactive'}">
                    ${admin.status === 'active' ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td>
                <div class="last-login">${admin.lastLogin}</div>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-button edit" title="Edit">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.75 2.25L15.75 5.25M1.5 16.5L4.5 16.125L15.375 5.25L12.375 2.25L1.5 13.125V16.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button class="action-button view" title="View Details">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.5 9C1.5 9 4.5 3 9 3C13.5 3 16.5 9 16.5 9C16.5 9 13.5 15 9 15C4.5 15 1.5 9 1.5 9Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <circle cx="9" cy="9" r="2.5" stroke="currentColor" stroke-width="1.5" fill="none"/>
                        </svg>
                    </button>
                    ${admin.status === 'active' ? `
                        <button class="action-button disable" title="Disable">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="9" cy="9" r="7" stroke="currentColor" stroke-width="1.5" fill="none"/>
                                <path d="M4 4L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                        </button>
                    ` : `
                        <button class="action-button enable" title="Enable">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 1.5V3M9 15V16.5M3 9H1.5M16.5 9H15M13.5 4.5L12.4 5.6M5.6 12.4L4.5 13.5M13.5 13.5L12.4 12.4M5.6 5.6L4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                <circle cx="9" cy="9" r="3" stroke="currentColor" stroke-width="1.5" fill="none"/>
                            </svg>
                        </button>
                    `}
                    <button class="action-button delete" title="Delete">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.25 4.5H15.75M7.5 8.25V12.75M10.5 8.25V12.75M3 4.5L3.75 14.25C3.75 14.6478 3.90804 15.0294 4.18934 15.3107C4.47064 15.592 4.85218 15.75 5.25 15.75H12.75C13.1478 15.75 13.5294 15.592 13.8107 15.3107C14.092 15.0294 14.25 14.6478 14.25 14.25L15 4.5M6 4.5V2.25C6 2.05109 6.07902 1.86032 6.21967 1.71967C6.36032 1.57902 6.55109 1.5 6.75 1.5H11.25C11.4489 1.5 11.6397 1.57902 11.7803 1.71967C11.921 1.86032 12 2.05109 12 2.25V4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render Audit Table
function renderAuditTable(data) {
    const tbody = document.getElementById('auditTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: #9CA3AF;">
                    No audit logs found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(log => `
        <tr>
            <td>
                <div class="timestamp">${log.timestamp}</div>
            </td>
            <td>
                <div class="audit-admin">
                    <div class="audit-avatar">${log.adminInitial}</div>
                    <div class="audit-name">${log.admin}</div>
                </div>
            </td>
            <td>
                <span class="action-badge ${getActionClass(log.action)}">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 1L8.5 4.5L12 5L9.5 7.5L10 11L7 9.5L4 11L4.5 7.5L2 5L5.5 4.5L7 1Z" stroke="currentColor" stroke-width="1.5" fill="currentColor"/>
                    </svg>
                    ${log.action}
                </span>
            </td>
            <td>
                <div class="audit-details">${log.details}</div>
            </td>
            <td>
                <div class="ip-address">${log.ipAddress}</div>
            </td>
        </tr>
    `).join('');
}

// Get action class for styling
function getActionClass(action) {
    const actionLower = action.toLowerCase().replace(/\s+/g, '-');
    if (actionLower.includes('approved')) return 'action-approved';
    if (actionLower.includes('updated')) return 'action-updated';
    if (actionLower.includes('created')) return 'action-created';
    if (actionLower.includes('processed')) return 'action-processed';
    if (actionLower.includes('deactivated')) return 'action-deactivated';
    return 'action-approved';
}

// Setup Search Filters
function setupSearchFilters() {
    // Admin search
    const adminSearch = document.getElementById('searchAdmins');
    if (adminSearch) {
        adminSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = adminsData.filter(admin => 
                admin.name.toLowerCase().includes(searchTerm) ||
                admin.email.toLowerCase().includes(searchTerm) ||
                admin.role.toLowerCase().includes(searchTerm)
            );
            renderAdminTable(filtered);
        });
    }
    
    // Audit search
    const auditSearch = document.getElementById('searchAudit');
    if (auditSearch) {
        auditSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filtered = auditLogsData.filter(log => 
                log.admin.toLowerCase().includes(searchTerm) ||
                log.action.toLowerCase().includes(searchTerm) ||
                log.details.toLowerCase().includes(searchTerm) ||
                log.ipAddress.includes(searchTerm)
            );
            renderAuditTable(filtered);
        });
    }
}
