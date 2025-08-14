// Modal functionality
function openEmailModal() {
    document.getElementById('emailModal').style.display = 'block';
    document.getElementById('emailInput').focus();
}

function closeEmailModal() {
    document.getElementById('emailModal').style.display = 'none';
    document.getElementById('emailForm').reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('emailModal');
    if (event.target === modal) {
        closeEmailModal();
    }
}

// Email collection functionality
function collectEmail(event) {
    event.preventDefault();
    
    const email = document.getElementById('emailInput').value;
    const emailService = document.getElementById('emailService').value;
    const emailVolume = document.getElementById('emailVolume').value;
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    
    // Basic email validation
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Show loading state
    submitButton.textContent = 'Submitting...';
    submitButton.disabled = true;
    
    // Get form data
    const formData = new FormData(event.target);
    
    // Submit to Formspree
    fetch(event.target.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // Store in localStorage as backup
            const emails = JSON.parse(localStorage.getItem('betaEmails') || '[]');
            emails.push({
                email: email,
                emailService: emailService,
                emailVolume: emailVolume,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('betaEmails', JSON.stringify(emails));
            
            // Show success message
            showMessage('Thanks! You\'ll get exclusive early access when we launch.', 'success');
            
            // Reset form and close modal
            document.getElementById('emailForm').reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Close modal after delay
            setTimeout(() => {
                closeEmailModal();
            }, 3000);
            
        } else {
            throw new Error('Submission failed');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showMessage('Something went wrong. Please try again.', 'error');
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Message display function
function showMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message element
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        animation: slideIn 0.3s ease;
        ${type === 'success' ? 'background: #4CAF50;' : 'background: #f44336;'}
    `;
    
    document.body.appendChild(messageElement);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 300);
    }, 5000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add some interactive animations to the visual mockup
document.addEventListener('DOMContentLoaded', function() {
    const emailItems = document.querySelectorAll('.email-item');
    
    // Add hover effects to email items
    emailItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add keyboard navigation for modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeEmailModal();
        }
    });
});

// Analytics tracking (placeholder for actual analytics)
function trackEvent(eventName, properties = {}) {
    // Replace with your actual analytics implementation
    console.log('Event tracked:', eventName, properties);
    
    // Example: Google Analytics 4
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, properties);
    // }
}

// Track CTA button clicks
document.querySelector('.cta-button').addEventListener('click', function() {
    trackEvent('cta_button_clicked', {
        button_text: 'Join the Beta',
        location: 'hero_section'
    });
});
