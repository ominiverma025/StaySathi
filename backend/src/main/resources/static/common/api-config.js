// API Configuration

const API_BASE_URL = 'http://localhost:8080/api';

const API_ENDPOINTS = {
    // Auth endpoints
    SIGNUP: `${API_BASE_URL}/auth/signup`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    
    // Contact endpoints
    CONTACT: `${API_BASE_URL}/contact`,
    
    // User endpoints
    USERS: `${API_BASE_URL}/users`,
    USER_STATS: `${API_BASE_URL}/users/stats`,
    USER_BY_ID: (id) => `${API_BASE_URL}/users/${id}`,
    
    // Room endpoints
    ROOMS: `${API_BASE_URL}/rooms`,
    ROOMS_AVAILABLE: `${API_BASE_URL}/rooms/available`,
    ROOMS_STATS: `${API_BASE_URL}/rooms/stats`,
    ROOM_ALLOCATE: `${API_BASE_URL}/rooms/allocate`,
    ROOM_ALLOCATIONS: `${API_BASE_URL}/rooms/allocations`,
    ROOM_ALLOCATIONS_BY_USER: (userId) => `${API_BASE_URL}/rooms/allocations/user/${userId}`,
    
    // Complaint endpoints
    COMPLAINTS: `${API_BASE_URL}/complaints`,
    COMPLAINTS_BY_USER: (userId) => `${API_BASE_URL}/complaints/user/${userId}`,
    COMPLAINT_UPDATE_STATUS: (complaintId) => `${API_BASE_URL}/complaints/${complaintId}/status`
};

// Utility function to make API calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(endpoint, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        API_BASE_URL,
        API_ENDPOINTS,
        apiCall
    };
}

