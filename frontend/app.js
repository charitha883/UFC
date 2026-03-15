
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}

document.addEventListener('DOMContentLoaded', () => {
            // Smooth scrolling for navigation links
            document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });

            // Menu category filtering
            const menuItems = document.querySelectorAll('.menu-item');
            const categoryButtons = document.querySelectorAll('.menu-category-btn');

            categoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to the clicked button
                    button.classList.add('active');

                    const category = button.dataset.category;

                    menuItems.forEach(item => {
                        if (category === 'all' || item.dataset.category === category) {
                            item.style.display = 'block'; // Show item
                        } else {
                            item.style.display = 'none'; // Hide item
                        }
                    });
                });
            });

            // Contact Form Submission (Client-side only simulation)
            const contactForm = document.getElementById('contactForm');
            const formMessage = document.getElementById('formMessage');

            contactForm.addEventListener('submit', function(e) {
                e.preventDefault(); // Prevent actual form submission

                // Basic validation
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const message = document.getElementById('message').value.trim();

                if (name === '' || email === '' || message === '') {
                    formMessage.textContent = 'Please fill in all fields.';
                    formMessage.className = 'form-message error';
                    formMessage.style.display = 'block';
                    return;
                }

                // Simulate success as there is no backend
                formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
                formMessage.className = 'form-message success';
                formMessage.style.display = 'block';

                // Clear the form
                contactForm.reset();

                // Hide message after a few seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            });
        });