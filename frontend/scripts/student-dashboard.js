// Student Dashboard specific functionality

document.addEventListener('DOMContentLoaded', function() {
    // Check if student is logged in
    checkRole(['Student']);
    
    const user = getCurrentUser();
    if (user) {
        // Load student data
        loadRoomDetails(user.userId);
        loadStudentComplaints(user.userId);
    }
    
    // Initialize complaint form
    initializeComplaintForm();
});

// Load room details for student
async function loadRoomDetails(userId) {
    const roomDetailsCard = document.getElementById('roomDetailsCard');
    
    try {
        const allocations = await getRoomAllocationsByUser(userId);
        
        if (allocations && allocations.length > 0) {
            const currentAllocation = allocations[0]; // Get the most recent allocation
            
            const statusBadge = getStatusBadge(currentAllocation.status);
            
            roomDetailsCard.innerHTML = `
                <div class="room-info">
                    <h3><i class="fas fa-bed"></i> Room: ${currentAllocation.room.roomName}</h3>
                    <div class="room-details-grid">
                        <div class="detail-item">
                            <span class="detail-label">Date of Join:</span>
                            <span class="detail-value">${formatDate(currentAllocation.dateOfJoin)}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Date to Leave:</span>
                            <span class="detail-value">${currentAllocation.dateToLeave ? formatDate(currentAllocation.dateToLeave) : 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Allotted Fee:</span>
                            <span class="detail-value">₹${currentAllocation.allotedFee}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Pending Fee:</span>
                            <span class="detail-value">₹${currentAllocation.pendingFee}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Payment Status:</span>
                            <span class="detail-value">${statusBadge}</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            roomDetailsCard.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-info-circle"></i>
                    <p>No room allocated yet. Please contact the warden.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading room details:', error);
        roomDetailsCard.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Error loading room details.</p>
            </div>
        `;
    }
}

// Load student complaints
async function loadStudentComplaints(userId) {
    const complaintsList = document.getElementById('complaintsList');
    
    try {
        const complaints = await loadComplaintsByUser(userId);
        
        if (complaints && complaints.length > 0) {
            complaintsList.innerHTML = complaints.map(complaint => {
                const statusBadge = getComplaintStatusBadge(complaint.status);
                const titleFormatted = formatComplaintTitle(complaint.title);
                
                return `
                    <div class="complaint-card">
                        <div class="complaint-header">
                            <h4>${titleFormatted}</h4>
                            ${statusBadge}
                        </div>
                        <p class="complaint-description">${complaint.description}</p>
                        <p class="complaint-date">Submitted: ${formatDate(complaint.createdDate)}</p>
                    </div>
                `;
            }).join('');
        } else {
            complaintsList.innerHTML = `
                <div class="no-data">
                    <i class="fas fa-check-circle"></i>
                    <p>No complaints raised yet.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading complaints:', error);
        complaintsList.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Error loading complaints.</p>
            </div>
        `;
    }
}

// Show raise complaint modal
function showRaiseComplaintModal() {
    const modal = document.getElementById('raiseComplaintModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

// Hide complaint modal
function hideComplaintModal() {
    const modal = document.getElementById('raiseComplaintModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Initialize complaint form
function initializeComplaintForm() {
    const form = document.getElementById('raiseComplaintForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const user = getCurrentUser();
        
        const complaintData = {
            title: document.getElementById('complaintTitle').value,
            description: document.getElementById('complaintDescription').value,
            userId: user.userId
        };
        
        try {
            const response = await createComplaint(complaintData);
            
            if (response.success) {
                alert('Complaint raised successfully!');
                form.reset();
                hideComplaintModal();
                
                // Reload complaints
                loadStudentComplaints(user.userId);
            } else {
                throw new Error(response.message);
            }
        } catch (error) {
            alert('Error raising complaint: ' + error.message);
        }
    });
}

// Helper function to get status badge
function getStatusBadge(status) {
    const statusClasses = {
        'INITIATED': 'badge-warning',
        'IN_PROGRESS': 'badge-info',
        'RESOLVED': 'badge-success'
    };
    
    const statusClass = statusClasses[status] || 'badge-secondary';
    return `<span class="badge ${statusClass}">${status.replace('_', ' ')}</span>`;
}

// Helper function to get complaint status badge
function getComplaintStatusBadge(status) {
    const statusClasses = {
        'INITIATED': 'badge-warning',
        'IN_PROGRESS': 'badge-info',
        'RESOLVED': 'badge-success'
    };
    
    const statusClass = statusClasses[status] || 'badge-secondary';
    return `<span class="badge ${statusClass}">${status.replace('_', ' ')}</span>`;
}

// Helper function to format complaint title
function formatComplaintTitle(title) {
    return title.replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

