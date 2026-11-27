// Smooth scrolling for navigation


document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact button

document.querySelector('.btn').addEventListener('click', function() {
    console.log('Welcome to my portfolio!');
});

// Social icons animation

document.querySelectorAll('.social-icons a').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'rotate(360deg)';
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'rotate(0deg)';
    });
});

// Download CV button
document.getElementById('cvButton').addEventListener('click', function(e) {
    e.preventDefault();
    alert('My CV will be available soon!');
});