// Authentication handling

// Toggle between login and signup forms
function toggleForms() {
    const loginCard = document.querySelector('.login-card:not(#signupCard)');
    const signupCard = document.getElementById('signupCard');
    
    if (loginCard.style.display === 'none') {
        loginCard.style.display = 'block';
        signupCard.style.display = 'none';
    } else {
        loginCard.style.display = 'none';
        signupCard.style.display = 'block';
    }
}

// Toggle password visibility for any field
function togglePasswordField(fieldId, eyeId) {
    const passwordField = document.getElementById(fieldId);
    const eyeIcon = document.getElementById(eyeId);
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// Legacy toggle password function for backward compatibility
function togglePassword() {
    togglePasswordField('password', 'passwordEye');
}

// Handle login form submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const loader = document.getElementById('btnLoader');
            const errorMessage = document.getElementById('errorMessage');
            const btnText = this.querySelector('.btn-text');
            
            // Show loader
            loader.style.display = 'block';
            btnText.style.display = 'none';
            errorMessage.textContent = '';
            
            const formData = {
                username: document.getElementById('username').value,
                password: document.getElementById('password').value
            };
            
            try {
                const response = await apiCall(API_ENDPOINTS.LOGIN, {
                    method: 'POST',
                    body: JSON.stringify(formData)
                });
                
                if (response.success) {
                    // Store user data in session storage
                    sessionStorage.setItem('user', JSON.stringify(response.data));
                    
                    // Redirect based on role
                    const role = response.data.role;
                    if (role === 'Warden') {
                        window.location.href = 'warden-dashboard.html';
                    } else if (role === 'Student') {
                        window.location.href = 'student-dashboard.html';
                    } else if (role === 'Faculty') {
                        window.location.href = 'faculty-dashboard.html';
                    }
                } else {
                    throw new Error(response.message);
                }
            } catch (error) {
                errorMessage.textContent = error.message || 'Login failed. Please try again.';
                errorMessage.style.display = 'block';
            } finally {
                loader.style.display = 'none';
                btnText.style.display = 'inline';
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const loader = document.getElementById('signupBtnLoader');
            const errorMessage = document.getElementById('signupErrorMessage');
            const successMessage = document.getElementById('signupSuccessMessage');
            const btnText = this.querySelector('.btn-text');
            
            // Show loader
            loader.style.display = 'block';
            btnText.style.display = 'none';
            errorMessage.textContent = '';
            successMessage.textContent = '';
            errorMessage.style.display = 'none';
            successMessage.style.display = 'none';
            
            const formData = {
                name: document.getElementById('signupName').value,
                username: document.getElementById('signupUsername').value,
                password: document.getElementById('signupPassword').value,
                confirmPassword: document.getElementById('confirmPassword').value,
                role: document.getElementById('role').value
            };
            
            // Validate passwords match
            if (formData.password !== formData.confirmPassword) {
                errorMessage.textContent = 'Passwords do not match';
                errorMessage.style.display = 'block';
                loader.style.display = 'none';
                btnText.style.display = 'inline';
                return;
            }
            
            try {
                const response = await apiCall(API_ENDPOINTS.SIGNUP, {
                    method: 'POST',
                    body: JSON.stringify(formData)
                });
                
                if (response.success) {
                    successMessage.textContent = 'Account created successfully! Redirecting to login...';
                    successMessage.style.display = 'block';
                    
                    // Reset form
                    signupForm.reset();
                    
                    // Switch to login form after 2 seconds
                    setTimeout(() => {
                        toggleForms();
                    }, 2000);
                } else {
                    throw new Error(response.message);
                }
            } catch (error) {
                errorMessage.textContent = error.message || 'Signup failed. Please try again.';
                errorMessage.style.display = 'block';
            } finally {
                loader.style.display = 'none';
                btnText.style.display = 'inline';
            }
        });
    }
});

// Check if user is logged in
function isLoggedIn() {
    return sessionStorage.getItem('user') !== null;
}

// Get current user
function getCurrentUser() {
    const userStr = sessionStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Logout function
function logout() {
    sessionStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Check role and redirect if necessary
function checkRole(allowedRoles) {
    const user = getCurrentUser();
    
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    
    if (!allowedRoles.includes(user.role)) {
        alert('You do not have permission to access this page');
        logout();
        return false;
    }
    
    return true;
}

