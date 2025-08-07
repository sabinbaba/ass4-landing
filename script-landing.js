document.addEventListener('DOMContentLoaded', function() {
    // Form submission
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value.trim();
            const village = this.querySelector('input[placeholder="Village/Town"]').value.trim();
            const phone = this.querySelector('input[type="tel"]').value.trim();
            
            // Simple validation
            if (!name || !village || !phone) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real app, you would send this to a server
            console.log('Form submitted:', { name, village, phone });
            
            // Show success message
            alert(`Thank you, ${name}! We'll contact you at ${phone} about net delivery in ${village}.`);
            
            // Reset form
            this.reset();
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
    
    // Animate steps on scroll
    const animateOnScroll = function() {
        const steps = document.querySelectorAll('.step');
        
        steps.forEach(step => {
            const stepPosition = step.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (stepPosition < screenPosition) {
                step.style.opacity = '1';
                step.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = 'all 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Trigger once on load
});