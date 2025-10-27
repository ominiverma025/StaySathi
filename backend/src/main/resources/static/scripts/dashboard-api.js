// Dashboard API integrations

// Load dashboard stats for warden
async function loadDashboardStats() {
    try {
        // Get student count
        const userStatsResponse = await apiCall(API_ENDPOINTS.USER_STATS);
        if (userStatsResponse.success) {
            const studentCount = userStatsResponse.data.studentCount;
            document.querySelector('.stat-card:nth-child(1) h3').textContent = studentCount;
        }
        
        // Get available rooms count
        const roomStatsResponse = await apiCall(API_ENDPOINTS.ROOMS_STATS);
        if (roomStatsResponse.success) {
            const availableRooms = roomStatsResponse.data.availableRooms;
            document.querySelector('.stat-card:nth-child(2) h3').textContent = availableRooms;
        }
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Load all rooms
async function loadRooms() {
    try {
        const response = await apiCall(API_ENDPOINTS.ROOMS);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        console.error('Error loading rooms:', error);
        return [];
    }
}

// Load available rooms
async function loadAvailableRooms() {
    try {
        const response = await apiCall(API_ENDPOINTS.ROOMS_AVAILABLE);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        console.error('Error loading available rooms:', error);
        return [];
    }
}

// Load all students
async function loadStudents() {
    try {
        const response = await apiCall(API_ENDPOINTS.USERS);
        if (response.success) {
            // Filter only students
            return response.data.filter(user => user.role.roleName === 'Student');
        }
    } catch (error) {
        console.error('Error loading students:', error);
        return [];
    }
}

// Load students without room allocation
async function loadUnallocatedStudents() {
    try {
        const [usersResponse, allocationsResponse] = await Promise.all([
            apiCall(API_ENDPOINTS.USERS),
            apiCall(API_ENDPOINTS.ROOM_ALLOCATIONS)
        ]);
        
        if (usersResponse.success && allocationsResponse.success) {
            const students = usersResponse.data.filter(user => user.role.roleName === 'Student');
            const allocatedUserIds = new Set(allocationsResponse.data.map(a => a.user.id));
            return students.filter(student => !allocatedUserIds.has(student.id));
        }
    } catch (error) {
        console.error('Error loading unallocated students:', error);
        return [];
    }
}

// Add new room
async function addRoom(roomName) {
    try {
        const response = await apiCall(API_ENDPOINTS.ROOMS, {
            method: 'POST',
            body: JSON.stringify({ roomName })
        });
        return response;
    } catch (error) {
        console.error('Error adding room:', error);
        throw error;
    }
}

// Allocate room to student
async function allocateRoom(allocationData) {
    try {
        const response = await apiCall(API_ENDPOINTS.ROOM_ALLOCATE, {
            method: 'POST',
            body: JSON.stringify(allocationData)
        });
        return response;
    } catch (error) {
        console.error('Error allocating room:', error);
        throw error;
    }
}

// Get room allocations for a user
async function getRoomAllocationsByUser(userId) {
    try {
        const response = await apiCall(API_ENDPOINTS.ROOM_ALLOCATIONS_BY_USER(userId));
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        console.error('Error loading room allocations:', error);
        return [];
    }
}

// Load complaints
async function loadComplaints() {
    try {
        const response = await apiCall(API_ENDPOINTS.COMPLAINTS);
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        console.error('Error loading complaints:', error);
        return [];
    }
}

// Load complaints by user
async function loadComplaintsByUser(userId) {
    try {
        const response = await apiCall(API_ENDPOINTS.COMPLAINTS_BY_USER(userId));
        if (response.success) {
            return response.data;
        }
    } catch (error) {
        console.error('Error loading user complaints:', error);
        return [];
    }
}

// Create complaint
async function createComplaint(complaintData) {
    try {
        const response = await apiCall(API_ENDPOINTS.COMPLAINTS, {
            method: 'POST',
            body: JSON.stringify(complaintData)
        });
        return response;
    } catch (error) {
        console.error('Error creating complaint:', error);
        throw error;
    }
}

// Update complaint status
async function updateComplaintStatus(complaintId, status) {
    try {
        const response = await apiCall(API_ENDPOINTS.COMPLAINT_UPDATE_STATUS(complaintId), {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
        return response;
    } catch (error) {
        console.error('Error updating complaint status:', error);
        throw error;
    }
}

// Submit contact form
async function submitContactForm(contactData) {
    try {
        const response = await apiCall(API_ENDPOINTS.CONTACT, {
            method: 'POST',
            body: JSON.stringify(contactData)
        });
        return response;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        throw error;
    }
}

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a dashboard page
    if (document.querySelector('.dashboard-container')) {
        const user = getCurrentUser();
        if (user) {
            // Update user name in UI
            const userNameElement = document.getElementById('userName');
            const dashboardUserNameElement = document.getElementById('dashboardUserName');
            const userRoleElement = document.getElementById('userRole');
            
            if (userNameElement) userNameElement.textContent = user.name;
            if (dashboardUserNameElement) dashboardUserNameElement.textContent = user.name;
            if (userRoleElement) userRoleElement.textContent = user.role;
            
            // Load stats for warden dashboard
            if (user.role === 'Warden') {
                loadDashboardStats();
            }
        }
    }
});

