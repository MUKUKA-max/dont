// Mobile menu toggle
const butto = document.querySelector('.butto');
const navLinks = document.querySelector('.nav-links');

butto.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// counter animation
const counters = document.querySelectorAll('.counter');
const speed = 90000;

const startCounting = (counter) => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target/ speed;

    if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        requestAnimationFrame(() => startCounting(counter));
    } else {
        counter.innerText = target;
    }
};

// Improved intersection observer
 const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

  //to start impact counter
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            counters.forEach(counter => startCounting(counter));
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const impactSection = document.querySelector('.impact');
observer.observe(impactSection);

// Add form submission handler for newsletter
const newsletterForm = document.querySelector('.subscribe-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        // Add newsletter subscription logic here
        alert('Thank you for subscribing! We will keep you updated with our mission.');
    });
}