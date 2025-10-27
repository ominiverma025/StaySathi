// Console welcome message
console.log('%c🏠 Welcome to StaySathi Management System', 'color: #2563eb; font-size: 18px; font-weight: bold;');
console.log('%cDeveloped with ❤️ for student comfort and management', 'color: #64748b; font-size: 14px;');

// Global variables
let currentUser = null;
let searchData = [];

// Mock data for search suggestions (Indian names)
const mockStudents = [
    { name: 'Arjun Sharma', room: '201', type: 'student' },
    { name: 'Priya Patel', room: '305', type: 'student' },
    { name: 'Vikash Singh', room: '104', type: 'student' },
    { name: 'Sneha Gupta', room: '207', type: 'student' },
    { name: 'Rahul Kumar', room: '156', type: 'student' },
    { name: 'Meera Reddy', room: '298', type: 'student' },
    { name: 'Amit Joshi', room: '142', type: 'student' },
    { name: 'Kavya Iyer', room: '376', type: 'student' }
];

const mockComplaints = [
    { id: 'CMP001', issue: 'AC not working', room: '201', status: 'pending' },
    { id: 'CMP002', issue: 'Water heater problem', room: '305', status: 'resolved' },
    { id: 'CMP003', issue: 'Wi-Fi connectivity', room: '104', status: 'in-progress' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    // Authentication is now handled by auth.js and individual dashboard files
    // checkAuthStatus(); // Commented out to avoid conflicts with auth.js
});

// Initialize application
function initializeApp() {
    // Set up search data
    searchData = [...mockStudents, ...mockComplaints];
    
    // Initialize tooltips
    initializeTooltips();
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-container p');
    if (footerText) {
        footerText.innerHTML = footerText.innerHTML.replace('2025', currentYear);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            if (mainContent) {
                mainContent.classList.toggle('expanded');
            }
        });
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', showSearchSuggestions);
        document.addEventListener('click', hideSearchSuggestions);
    }
    
    // Sidebar links
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            setActiveSidebarLink(this);
            // Here you would load the appropriate content
            // showNotification('Feature coming soon!', 'info');
        });
    });
    
    // Modal close events
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target.id);
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Authentication functions
function checkAuthStatus() {
    const user = sessionStorage.getItem('user');
    if (user) {
        currentUser = JSON.parse(user);
        updateUserInfo();
        
        // Redirect to dashboard if on login page
        if (window.location.pathname.includes('login.html')) {
            // Redirect based on role
            const role = currentUser.role;
            if (role === 'Warden') {
                window.location.href = 'warden-dashboard.html';
            } else if (role === 'Student') {
                window.location.href = 'student-dashboard.html';
            } else if (role === 'Faculty') {
                window.location.href = 'faculty-dashboard.html';
            }
        }
    } else {
        // Redirect to login if not authenticated and not on public pages
        const publicPages = ['about.html', 'team.html', 'contact.html', 'login.html'];
        const currentPage = window.location.pathname.split('/').pop() || 'warden-dashboard.html';
        
        if (!publicPages.includes(currentPage)) {
            window.location.href = 'login.html';
        }
    }
}

// Login handler
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const btnLoader = document.getElementById('btnLoader');
    const btnText = document.querySelector('.btn-text');
    
    // Clear previous errors
    hideError();
    
    // Show loading
    btnLoader.classList.add('active');
    
    try {
        // Simulate API call
        await delay(1500);
        
        // Demo credentials validation
        const credentials = {
            'admin': { password: 'admin123', role: 'Admin', name: 'Rajesh Kumar' },
            'student': { password: 'student123', role: 'Student', name: 'Arjun Sharma' },
            'warden': { password: 'warden123', role: 'Warden', name: 'Priya Patel' }
        };
        
        if (credentials[username] && credentials[username].password === password) {
            // Successful login
            const user = {
                username,
                role: credentials[username].role,
                name: credentials[username].name,
                loginTime: new Date().toISOString()
            };
            
            sessionStorage.setItem('user', JSON.stringify(user));
            currentUser = user;
            
            showNotification('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = 'warden-dashboard.html';
            }, 1000);
        } else {
            throw new Error('Invalid username or password');
        }
    } catch (error) {
        showError(error.message);
    } finally {
        btnLoader.classList.remove('active');
    }
}

// Update user info in dashboard
function updateUserInfo() {
    if (currentUser) {
        const userNameElements = document.querySelectorAll('#userName, #dashboardUserName');
        const userRoleElement = document.getElementById('userRole');
        
        userNameElements.forEach(element => {
            if (element) element.textContent = currentUser.name;
        });
        
        if (userRoleElement) {
            userRoleElement.textContent = currentUser.role;
        }
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('user');
        currentUser = null;
        showNotification('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

// Contact form handler
async function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Clear previous errors
    clearFormErrors();
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    const btnLoader = document.getElementById('contactBtnLoader');
    btnLoader.classList.add('active');
    
    try {
        // Simulate API call
        await delay(2000);
        
        // Show success modal
        showModal('successModal');
        
        // Reset form
        e.target.reset();
        
        console.log('Contact form submitted:', data);
    } catch (error) {
        showNotification('Failed to send message. Please try again.', 'error');
    } finally {
        btnLoader.classList.remove('active');
    }
}

// Validate contact form
function validateContactForm(data) {
    let isValid = true;
    
    // First name validation
    if (!data.firstName || data.firstName.trim().length < 2) {
        showFieldError('firstNameError', 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Last name validation
    if (!data.lastName || data.lastName.trim().length < 2) {
        showFieldError('lastNameError', 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Email validation
    if (!data.email || !isValidEmail(data.email)) {
        showFieldError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation (optional but if provided should be valid)
    if (data.phone && !isValidPhone(data.phone)) {
        showFieldError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Subject validation
    if (!data.subject) {
        showFieldError('subjectError', 'Please select a subject');
        isValid = false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

// Search functionality
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (query.length < 2) {
        hideSuggestions();
        return;
    }
    
    const filteredData = searchData.filter(item => {
        if (item.name) {
            return item.name.toLowerCase().includes(query) || 
                   (item.room && item.room.includes(query));
        }
        if (item.issue) {
            return item.issue.toLowerCase().includes(query) || 
                   item.id.toLowerCase().includes(query);
        }
        return false;
    });
    
    showSuggestions(filteredData.slice(0, 5));
}

function showSuggestions(suggestions) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (!suggestionsContainer) return;
    
    if (suggestions.length === 0) {
        hideSuggestions();
        return;
    }
    
    suggestionsContainer.innerHTML = suggestions.map(item => {
        if (item.name) {
            return `<div class="suggestion-item" onclick="selectSuggestion('${item.name}')">
                      <strong>${item.name}</strong> - Room ${item.room}
                    </div>`;
        } else {
            return `<div class="suggestion-item" onclick="selectSuggestion('${item.id}')">
                      <strong>${item.id}</strong> - ${item.issue}
                    </div>`;
        }
    }).join('');
    
    suggestionsContainer.style.display = 'block';
}

function hideSuggestions() {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (suggestionsContainer) {
        suggestionsContainer.style.display = 'none';
    }
}

function showSearchSuggestions() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput && searchInput.value.trim().length >= 2) {
        handleSearch({ target: searchInput });
    }
}

function hideSearchSuggestions(e) {
    const searchContainer = document.querySelector('.search-section');
    if (searchContainer && !searchContainer.contains(e.target)) {
        hideSuggestions();
    }
}

function selectSuggestion(value) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = value;
    }
    hideSuggestions();
    showNotification(`Selected: ${value}`, 'info');
}

// FAQ functionality
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle current item
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Password toggle
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('passwordEye');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

// Sidebar navigation
function setActiveSidebarLink(activeLink) {
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Error handling functions
function showError(message) {
    const errorElement = document.getElementById('errorMessage');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function hideError() {
    const errorElement = document.getElementById('errorMessage');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearFormErrors() {
    document.querySelectorAll('.error-text').forEach(error => {
        error.classList.remove('show');
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 2001;
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: '#059669',
        error: '#dc2626',
        warning: '#d97706',
        info: '#2563eb'
    };
    return colors[type] || colors.info;
}

// Utility functions
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Tooltip functionality
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const element = e.target;
    const title = element.getAttribute('title');
    if (!title) return;
    
    // Remove title to prevent default tooltip
    element.setAttribute('data-tooltip', title);
    element.removeAttribute('title');
    
    // Create custom tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = title;
    tooltip.style.cssText = `
        position: absolute;
        background: #1e293b;
        color: white;
        padding: 0.5rem 0.75rem;
        border-radius: 0.25rem;
        font-size: 0.875rem;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.2s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    // Position tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
    
    // Show tooltip
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 100);
    
    // Store reference for cleanup
    element._tooltip = tooltip;
}

function hideTooltip(e) {
    const element = e.target;
    const tooltip = element._tooltip;
    
    if (tooltip) {
        tooltip.remove();
        delete element._tooltip;
    }
    
    // Restore original title
    const originalTitle = element.getAttribute('data-tooltip');
    if (originalTitle) {
        element.setAttribute('title', originalTitle);
        element.removeAttribute('data-tooltip');
    }
}

// Handle image errors (replace with placeholder)
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTI1QzE3NSAxMzMuMjg0IDE2Ny4yODQgMTQxIDE1OSAxNDFDMTUwLjcxNiAxNDEgMTQzIDEzMy4yODQgMTQzIDEyNUMxNDMgMTE2LjcxNiAxNTAuNzE2IDEwOSAxNTkgMTA5QzE2Ny4yODQgMTA5IDE3NSAxMTYuNzE2IDE3NSAxMjVaIiBmaWxsPSIjOUM5Qzk3Ii8+CjxwYXRoIGQ9Ik0yMzEgMTY5TDE5MyAxNDVMMTU3IDE2OUwxNTcgMTkxTDIzMSAxOTFWMTY5WiIgZmlsbD0iIzlDOUM5NyIvPgo8cGF0aCBkPSJNNzQgNzRIMzI2VjIyNkg3NFY3NFoiIHN0cm9rZT0iIzlDOUM5NyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+';
        e.target.alt = 'Image not available';
    }
}, true);

// Add CSS for notifications and tooltips dynamically
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideInRight 0.3s ease;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        opacity: 0.8;
    }
    
    .notification-close:hover {
        opacity: 1;
        background: rgba(255, 255, 255, 0.1);
    }
    
    .custom-tooltip {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
`;
document.head.appendChild(dynamicStyles);

// Export functions for global access
window.logout = logout;
window.showModal = showModal;
window.hideModal = hideModal;
window.togglePassword = togglePassword;
window.toggleFaq = toggleFaq;

// Log successful script load
console.log('%c✅ StaySathi Management System loaded successfully!', 'color: #059669; font-weight: bold;');