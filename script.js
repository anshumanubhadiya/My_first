document.addEventListener('DOMContentLoaded', function() {
  // Form validation for login
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      // Simple validation
      if (!email || !password) {
        alert('Please fill in all fields');
        return;
      }
      
      // Here you would typically send the data to your server
      console.log('Login submitted', { email, password });
      
      // For demo purposes, redirect to home after 1 second
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    });
  }
  
  // Form validation for registration
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = {
        firstName: document.getElementById('first-name').value,
        lastName: document.getElementById('last-name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirm-password').value,
        gender: document.getElementById('gender').value,
        birthdate: document.getElementById('birthdate').value,
        terms: document.getElementById('terms').checked
      };
      
      // Validation
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      
      if (!formData.terms) {
        alert('You must agree to the terms and conditions');
        return;
      }
      
      // Here you would typically send the data to your server
      console.log('Registration submitted', formData);
      
      // For demo purposes, redirect to home after 1 second
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    });
  }
  
  // Animation triggers when elements come into view
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (elementPosition < screenPosition) {
        element.classList.add('animate-fadeIn');
      }
    });
  };
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on page load
});
