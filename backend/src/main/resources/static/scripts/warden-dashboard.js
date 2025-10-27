// Warden Dashboard specific functionality

// Check if user is warden on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if warden is logged in
    checkRole(['Warden']);
    
    // Initialize forms
    initializeAddRoomForm();
    initializeAllocateRoomForm();
});

// Show add room modal
function showAddRoomModal() {
    const modal = document.getElementById('addRoomModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

// Show allocate room modal and load data
async function showAllocateRoomModal() {
    const modal = document.getElementById('allocateRoomModal');
    if (modal) {
        modal.style.display = 'block';
        
        // Load unallocated students and available rooms
        await loadStudentOptions();
        await loadRoomOptions();
    }
}

// Load student options for allocation
async function loadStudentOptions() {
    const studentSelect = document.getElementById('studentSelect');
    if (!studentSelect) return;
    
    try {
        const students = await loadUnallocatedStudents();
        
        studentSelect.innerHTML = '<option value="">Select a student</option>';
        
        students.forEach(student => {
            const option = document.createElement('option');
            option.value = student.id;
            option.textContent = `${student.name} (${student.username})`;
            studentSelect.appendChild(option);
        });
        
        if (students.length === 0) {
            studentSelect.innerHTML = '<option value="">No unallocated students</option>';
        }
    } catch (error) {
        console.error('Error loading students:', error);
        studentSelect.innerHTML = '<option value="">Error loading students</option>';
    }
}

// Load room options for allocation
async function loadRoomOptions() {
    const roomSelect = document.getElementById('roomSelect');
    if (!roomSelect) return;
    
    try {
        const rooms = await loadAvailableRooms();
        
        roomSelect.innerHTML = '<option value="">Select a room</option>';
        
        rooms.forEach(room => {
            const option = document.createElement('option');
            option.value = room.id;
            option.textContent = room.roomName;
            roomSelect.appendChild(option);
        });
        
        if (rooms.length === 0) {
            roomSelect.innerHTML = '<option value="">No available rooms</option>';
        }
    } catch (error) {
        console.error('Error loading rooms:', error);
        roomSelect.innerHTML = '<option value="">Error loading rooms</option>';
    }
}

// Initialize add room form
function initializeAddRoomForm() {
    const form = document.getElementById('addRoomForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const roomName = document.getElementById('roomName').value.trim();
        
        try {
            const response = await addRoom(roomName);
            
            if (response.success) {
                alert('Room added successfully!');
                form.reset();
                hideModal('addRoomModal');
                
                // Reload dashboard stats
                loadDashboardStats();
            } else {
                throw new Error(response.message);
            }
        } catch (error) {
            alert('Error adding room: ' + error.message);
        }
    });
}

// Initialize allocate room form
function initializeAllocateRoomForm() {
    const form = document.getElementById('allocateRoomForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            userId: parseInt(document.getElementById('studentSelect').value),
            roomId: parseInt(document.getElementById('roomSelect').value),
            dateOfJoin: document.getElementById('dateOfJoin').value,
            dateToLeave: document.getElementById('dateToLeave').value || null,
            allotedFee: parseFloat(document.getElementById('allotedFee').value)
        };
        
        try {
            const response = await allocateRoom(formData);
            
            if (response.success) {
                alert('Room allocated successfully!');
                form.reset();
                hideModal('allocateRoomModal');
                
                // Reload dashboard stats
                loadDashboardStats();
            } else {
                throw new Error(response.message);
            }
        } catch (error) {
            alert('Error allocating room: ' + error.message);
        }
    });
}

// Hide modal helper
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Show modal helper
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    // Show the requested section
    const targetSection = document.getElementById('section-' + sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
    }
    
    // Update sidebar active state
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Load data for the section
    switch(sectionId) {
        case 'students':
            loadAllStudents();
            break;
        case 'rooms':
            loadAllRooms();
            break;
        case 'fees':
            loadPendingFees();
            break;
        case 'complaints':
            loadAllComplaints();
            break;
    }
}

// Load all students
async function loadAllStudents() {
    const tbody = document.getElementById('studentTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Loading students...</td></tr>';
    
    try {
        const response = await fetch('/api/users/students', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load students');
        }
        
        const students = await response.json();
        
        if (!students || students.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No students found</td></tr>';
            return;
        }
        
        tbody.innerHTML = '';
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.username}</td>
                <td>${student.roomNumber || 'Not Allocated'}</td>
                <td><span class="badge ${student.roomNumber ? 'badge-success' : 'badge-warning'}">${student.roomNumber ? 'Allocated' : 'Pending'}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="viewStudent(${student.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading students:', error);
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error loading students. Please try again.</td></tr>';
    }
}

// Load all rooms
async function loadAllRooms() {
    const tbody = document.getElementById('roomTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="4" class="text-center">Loading rooms...</td></tr>';
    
    try {
        const response = await fetch('/api/rooms', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load rooms');
        }
        
        const result = await response.json();
        const rooms = result.data || result; // Handle both ApiResponse and direct array
        
        if (!rooms || rooms.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center">No rooms found</td></tr>';
            return;
        }
        
        tbody.innerHTML = '';
        rooms.forEach(room => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${room.roomName}</td>
                <td><span class="badge ${room.disabled ? 'badge-danger' : 'badge-success'}">${room.disabled ? 'Occupied' : 'Available'}</span></td>
                <td>${room.allocatedTo || 'Not Allocated'}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="viewRoom(${room.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading rooms:', error);
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-danger">Error loading rooms. Please try again.</td></tr>';
    }
}

// Load pending fees
async function loadPendingFees() {
    const tbody = document.getElementById('feeTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">Loading pending fees...</td></tr>';
    
    try {
        const response = await fetch('/api/rooms/pending-fees', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load pending fees');
        }
        
        const feeRecords = await response.json();
        
        if (!feeRecords || feeRecords.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No pending fees found</td></tr>';
            return;
        }
        
        tbody.innerHTML = '';
        feeRecords.forEach(record => {
            const paidAmount = record.allotedFee - record.pendingFee;
            const statusClass = record.status === 'RESOLVED' ? 'badge-success' : 
                               record.status === 'IN_PROGRESS' ? 'badge-warning' : 'badge-danger';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${record.userName}</td>
                <td>${record.roomNumber}</td>
                <td>₹${record.allotedFee.toLocaleString()}</td>
                <td>₹${paidAmount.toLocaleString()}</td>
                <td><strong class="text-danger">₹${record.pendingFee.toLocaleString()}</strong></td>
                <td><span class="badge ${statusClass}">${record.status}</span></td>
                <td>
                    <button class="btn btn-success btn-sm" onclick="updateFeeStatus(${record.id})">
                        <i class="fas fa-edit"></i> Update
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading pending fees:', error);
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-danger">Error loading pending fees. Please try again.</td></tr>';
    }
}

// Load all complaints
async function loadAllComplaints() {
    const container = document.getElementById('complaintsContainer');
    if (!container) return;
    
    container.innerHTML = '<p class="text-center">Loading complaints...</p>';
    
    try {
        const response = await fetch('/api/complaints', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to load complaints');
        }
        
        const result = await response.json();
        const complaints = result.data || result; // Handle both ApiResponse and direct array
        
        if (!complaints || complaints.length === 0) {
            container.innerHTML = '<p class="text-center">No complaints found</p>';
            return;
        }
        
        container.innerHTML = '';
        complaints.forEach(complaint => {
            const statusClass = complaint.status === 'RESOLVED' ? 'resolved' :
                              complaint.status === 'IN_PROGRESS' ? 'in-progress' : 'pending';
            
            const userName = complaint.user ? complaint.user.name : (complaint.userName || 'Unknown');
            const createdDate = complaint.createdDate || new Date().toISOString();
            
            const card = document.createElement('div');
            card.className = `complaint-card status-${statusClass}`;
            card.innerHTML = `
                <div class="complaint-header">
                    <div class="complaint-title">${complaint.title}</div>
                    <span class="complaint-status ${statusClass}">${complaint.status}</span>
                </div>
                <div class="complaint-body">
                    <p>${complaint.description}</p>
                </div>
                <div class="complaint-footer">
                    <span><i class="fas fa-user"></i> ${userName}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(createdDate)}</span>
                </div>
                <div style="margin-top: 15px;">
                    <button class="btn btn-primary btn-sm" onclick="updateComplaintStatus(${complaint.id}, 'IN_PROGRESS')">
                        <i class="fas fa-play"></i> In Progress
                    </button>
                    <button class="btn btn-success btn-sm" onclick="updateComplaintStatus(${complaint.id}, 'RESOLVED')">
                        <i class="fas fa-check"></i> Resolve
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading complaints:', error);
        container.innerHTML = '<p class="text-center text-danger">Error loading complaints. Please try again.</p>';
    }
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
    });
}

// Update complaint status
async function updateComplaintStatus(complaintId, status) {
    try {
        const response = await fetch(`/api/complaints/${complaintId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: status })
        });
        
        if (!response.ok) {
            throw new Error('Failed to update complaint status');
        }
        
        alert('Complaint status updated successfully!');
        loadAllComplaints(); // Reload complaints
    } catch (error) {
        console.error('Error updating complaint status:', error);
        alert('Error updating complaint status. Please try again.');
    }
}

// View student details
function viewStudent(studentId) {
    console.log('View student:', studentId);
    // TODO: Implement student detail view modal
}

// View room details
function viewRoom(roomId) {
    console.log('View room:', roomId);
    // TODO: Implement room detail view modal
}

// Update fee status
function updateFeeStatus(recordId) {
    const newPendingFee = prompt('Enter the new pending fee amount:');
    if (newPendingFee !== null && newPendingFee !== '') {
        console.log('Update fee for record:', recordId, 'New pending fee:', newPendingFee);
        // TODO: Implement API call to update fee
        alert('Fee update functionality will be available soon!');
    }
}

