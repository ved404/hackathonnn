// Sample audit log data
const auditLogs = [
    {
        timestamp: '2024-04-04T14:30:45.123Z',
        actor: 'SGT. Johnson, A.',
        actionType: 'Transfer',
        assetId: 'M4 Carbine',
        location: 'Armory B',
        status: 'success',
        category: 'weapons',
        severity: 'info'
    },
    {
        timestamp: '2024-04-04T13:15:22.456Z',
        actor: 'CPT. Smith, B.',
        actionType: 'Maintenance',
        assetId: 'Humvee',
        location: 'Forward Base Alpha',
        status: 'warning',
        category: 'vehicles',
        severity: 'warning'
    },
    {
        timestamp: '2024-04-04T12:00:10.789Z',
        actor: 'MAJ. Davis, C.',
        actionType: 'Decommission',
        assetId: 'Night Vision Goggles',
        location: 'Transit',
        status: 'critical',
        category: 'equipment',
        severity: 'critical'
    },
    {
        timestamp: '2024-04-04T11:45:33.012Z',
        actor: 'PVT. Wilson, D.',
        actionType: 'Access Granted',
        assetId: 'Ammunition Crate',
        location: 'Armory A',
        status: 'success',
        category: 'supplies',
        severity: 'info'
    },
    {
        timestamp: '2024-04-04T10:20:55.345Z',
        actor: 'SGT. Johnson, A.',
        actionType: 'Unauthorized Attempt',
        assetId: 'M249 SAW',
        location: 'Perimeter Gate',
        status: 'critical',
        category: 'weapons',
        severity: 'critical'
    }
];

const actors = ['SGT. Johnson, A.', 'CPT. Smith, B.', 'MAJ. Davis, C.', 'PVT. Wilson, D.', 'LT. Brown, E.'];
const actionTypes = ['Transfer', 'Maintenance', 'Decommission', 'Access Granted', 'Unauthorized Attempt', 'Inspection', 'Deployment'];
const locations = ['Armory B', 'Forward Base Alpha', 'Transit', 'Armory A', 'Perimeter Gate', 'Supply Depot', 'Training Ground'];
const categories = ['weapons', 'vehicles', 'equipment', 'supplies'];
const statuses = ['success', 'warning', 'critical'];

const assetNames = {
    weapons: ['M4 Carbine', 'M249 SAW', 'M240 Machine Gun', 'Javelin Missile', 'AT4 Rocket', 'M9 Pistol', 'M16 Rifle'],
    vehicles: ['M1 Abrams Tank', 'Humvee', 'Bradley Fighting Vehicle', 'Blackhawk Helicopter', 'C-130 Hercules', 'MRAP', 'Patriot Missile System'],
    equipment: ['Night Vision Goggles', 'Body Armor', 'Communications Radio', 'GPS System', 'Thermal Imager', 'Drone Surveillance', 'Field Hospital Kit'],
    supplies: ['Ammunition Crate', 'Fuel Drum', 'MRE Rations', 'Medical Supplies', 'Spare Parts', 'Tent Kit', 'Water Purification Unit']
};

function generateRandomLog() {
    const now = new Date();
    const randomOffset = Math.floor(Math.random() * 1000); // milliseconds
    const timestamp = new Date(now.getTime() - randomOffset).toISOString();
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const severity = status === 'success' ? 'info' : status === 'warning' ? 'warning' : 'critical';
    const category = categories[Math.floor(Math.random() * categories.length)];
    const assetName = assetNames[category][Math.floor(Math.random() * assetNames[category].length)];

    return {
        timestamp,
        actor: actors[Math.floor(Math.random() * actors.length)],
        actionType: actionTypes[Math.floor(Math.random() * actionTypes.length)],
        assetId: assetName,
        location: locations[Math.floor(Math.random() * locations.length)],
        status,
        category,
        severity
    };
}

function formatTimestamp(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        fractionalSecondDigits: 3
    });
}

function getStatusBadge(status) {
    const classes = {
        success: 'status-badge status-success',
        warning: 'status-badge status-warning',
        critical: 'status-badge status-critical'
    };
    const labels = {
        success: 'Successful',
        warning: 'Warning',
        critical: 'Critical Failure'
    };
    return `<span class="${classes[status]}">${labels[status]}</span>`;
}

function renderTable(data) {
    // Sort by timestamp descending (newest first)
    data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const tbody = document.getElementById('auditTableBody');
    tbody.innerHTML = data.map(log => `
        <tr class="hover:bg-gray-700">
            <td class="px-4 py-3 text-sm">${formatTimestamp(log.timestamp)}</td>
            <td class="px-4 py-3 text-sm">${log.actor}</td>
            <td class="px-4 py-3 text-sm">${log.actionType}</td>
            <td class="px-4 py-3 text-sm font-mono">${log.assetId}</td>
            <td class="px-4 py-3 text-sm">${log.location}</td>
            <td class="px-4 py-3 text-sm">${getStatusBadge(log.status)}</td>
        </tr>
    `).join('');
}

function addNewLog() {
    const newLog = generateRandomLog();
    auditLogs.unshift(newLog); // Add to beginning for newest first
    applyFilters(); // Re-apply current filters and re-render
}

function applyFilters() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const category = document.getElementById('assetCategory').value;
    const severity = document.getElementById('severityLevel').value;
    const search = document.getElementById('globalSearch').value.toLowerCase();

    let filtered = auditLogs.filter(log => {
        const logDate = new Date(log.timestamp).toISOString().split('T')[0];
        const dateMatch = (!startDate || logDate >= startDate) && (!endDate || logDate <= endDate);
        const categoryMatch = !category || log.category === category;
        const severityMatch = !severity || log.severity === severity;
        const searchMatch = !search ||
            log.assetId.toLowerCase().includes(search) ||
            log.actor.toLowerCase().includes(search) ||
            log.location.toLowerCase().includes(search);

        return dateMatch && categoryMatch && severityMatch && searchMatch;
    });

    renderTable(filtered);
}

function exportData() {
    alert('Export functionality would be implemented here. In a real application, this would generate PDF/CSV files.');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderTable(auditLogs);

    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('exportBtn').addEventListener('click', exportData);

    // Real-time search
    document.getElementById('globalSearch').addEventListener('input', applyFilters);

    // Initialize Lucide icons
    lucide.createIcons();

    // Simulate real-time updates
    setInterval(addNewLog, 5000); // Add new log every 5 seconds
});