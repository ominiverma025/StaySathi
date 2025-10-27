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

