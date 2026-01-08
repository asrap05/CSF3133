// FAQ Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get the feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    const notificationToast = document.getElementById('notificationToast');
    
    // Check if form exists on the page
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent form from submitting normally
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const questionType = document.getElementById('questionType').value;
            const message = document.getElementById('message').value;
            
            // Basic validation
            if (!name || !email || !questionType || !message) {
                showError('Please fill in all fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showError('Please enter a valid email address');
                return;
            }
            
            // Show success notification
            showSuccessNotification();
            
            // Reset form
            feedbackForm.reset();
            
            // In a real application, you would send this data to a server
            console.log('Feedback Submitted:', {
                name,
                email,
                questionType,
                message,
                timestamp: new Date().toISOString()
            });
        });
    }
    
    // FAQ Accordion functionality (optional - for expanding/collapsing questions)
    setupFAQAccordion();
    
    // Smooth scroll for anchor links
    setupSmoothScroll();
    
    // Form input focus effects
    setupFormFocusEffects();
});

// Function to show error message
function showError(message) {
    alert(message); // You can replace this with a nicer error display
    
    // Option: Create a nicer error notification
    // const errorDiv = document.createElement('div');
    // errorDiv.className = 'error-notification';
    // errorDiv.textContent = message;
    // document.body.appendChild(errorDiv);
    // setTimeout(() => errorDiv.remove(), 3000);
}

// Function to show success notification
function showSuccessNotification() {
    const toast = document.getElementById('notificationToast');
    
    if (toast) {
        // Show the toast
        toast.classList.add('show');
        
        // Hide the toast after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    } else {
        // Fallback alert if toast element doesn't exist
        alert('Thank you! Your feedback has been sent successfully.');
    }
}

// Optional: FAQ accordion functionality
function setupFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = answer.style.maxHeight;
            
            // Close all other answers
            document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
                if (otherAnswer !== answer) {
                    otherAnswer.style.maxHeight = null;
                    otherAnswer.previousElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current answer
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                this.classList.add('active');
            } else {
                answer.style.maxHeight = null;
                this.classList.remove('active');
            }
        });
    });
    
    // Add clickable cursor style to questions
    faqQuestions.forEach(question => {
        question.style.cursor = 'pointer';
    });
}

// Smooth scroll for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal page anchors, not external links
            if (href === '#' || href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Form input focus effects
function setupFormFocusEffects() {
    const formInputs = document.querySelectorAll('.feedback-form input, .feedback-form select, .feedback-form textarea');
    
    formInputs.forEach(input => {
        // Add focus effect
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // Remove focus effect
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Add validation styling on input
        input.addEventListener('input', function() {
            if (this.value) {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
        });
    });
}

// Add CSS for the FAQ accordion (optional - can be added to faq.css)
const faqAccordionStyles = `
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease-out;
    }
    
    .faq-question.active {
        color: #3a8fd6;
    }
    
    .faq-question.active::after {
        content: "−";
        float: right;
        font-weight: bold;
    }
    
    .faq-question::after {
        content: "+";
        float: right;
        font-weight: bold;
        color: #3a8fd6;
    }
    
    .error-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #f44336;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    }
    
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
    
    .form-group.focused label {
        color: #3a8fd6;
    }
    
    .form-group.has-value label {
        color: #2c3e50;
    }
`;

// Inject the styles into the page
const styleSheet = document.createElement('style');
styleSheet.textContent = faqAccordionStyles;
document.head.appendChild(styleSheet);