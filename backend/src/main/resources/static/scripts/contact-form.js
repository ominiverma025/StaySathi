// Contact form handling

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const loader = document.getElementById('contactBtnLoader');
            const btnText = this.querySelector('.btn-text');
            
            // Show loader
            if (loader) {
                loader.style.display = 'block';
            }
            if (btnText) {
                btnText.style.display = 'none';
            }
            
            // Clear previous errors
            document.querySelectorAll('.error-text').forEach(el => el.textContent = '');
            
            // Get form data
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            
            const contactData = {
                name: `${firstName} ${lastName}`,
                email: email,
                phone: phone,
                subject: subject,
                message: message
            };
            
            try {
                const response = await apiCall(API_ENDPOINTS.CONTACT, {
                    method: 'POST',
                    body: JSON.stringify(contactData)
                });
                
                if (response.success) {
                    // Show success message
                    alert('Thank you for contacting us! We will get back to you soon.');
                    
                    // Reset form
                    contactForm.reset();
                } else {
                    throw new Error(response.message);
                }
            } catch (error) {
                console.error('Error submitting contact form:', error);
                alert('Failed to submit the form. Please try again later.');
            } finally {
                // Hide loader
                if (loader) {
                    loader.style.display = 'none';
                }
                if (btnText) {
                    btnText.style.display = 'inline';
                }
            }
        });
    }
});

