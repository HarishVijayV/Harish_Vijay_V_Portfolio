/**
 * Harish Vijay V - Portfolio Scripts
 * Dark Neon Theme with Smooth Animations & Direct Mail Handling
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        menuIcon.onclick = () => {
            menuIcon.classList.toggle('fa-xmark');
            navbar.classList.toggle('active');
        };
    }

    // 2. Scroll Sections Active Link & Sticky Navbar
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');
    const header = document.querySelector('header');

    window.onscroll = () => {
        const top = window.scrollY;

        sections.forEach(sec => {
            const offset = sec.offsetTop - 150;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (top >= offset && top < offset + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const targetLink = document.querySelector(`header nav a[href*='${id}']`);
                    if (targetLink) {
                        targetLink.classList.add('active');
                    }
                });
            }
        });

        // Sticky Navbar
        if (header) {
            header.classList.toggle('sticky', top > 80);
        }

        // Close mobile navbar on scroll
        if (menuIcon && navbar) {
            menuIcon.classList.remove('fa-xmark');
            navbar.classList.remove('active');
        }
    };

    // 3. Typed.js Animated Text
    if (typeof Typed !== 'undefined') {
        new Typed('.multiple-text', {
            strings: [
                'Multi-Agent AI &amp; LangGraph',
                'PySpark, Kafka &amp; Airflow Pipelines',
                'FastAPI Microservices &amp; REST APIs',
                'NLP Research at NAACL 2025'
            ],
            typeSpeed: 55,
            backSpeed: 30,
            backDelay: 1200,
            loop: true
        });
    } else {
        // Fallback typing
        const elem = document.querySelector('.multiple-text');
        if (elem) {
            const strings = [
                'Multi-Agent AI & LangGraph',
                'PySpark, Kafka & Airflow Pipelines',
                'FastAPI Microservices & REST APIs',
                'NLP Research at NAACL 2025'
            ];
            let sIdx = 0, cIdx = 0, isDel = false;
            function type() {
                const cur = strings[sIdx];
                if (isDel) {
                    elem.textContent = cur.substring(0, cIdx - 1);
                    cIdx--;
                } else {
                    elem.textContent = cur.substring(0, cIdx + 1);
                    cIdx++;
                }
                if (!isDel && cIdx === cur.length) {
                    isDel = true;
                    setTimeout(type, 1200);
                    return;
                } else if (isDel && cIdx === 0) {
                    isDel = false;
                    sIdx = (sIdx + 1) % strings.length;
                }
                setTimeout(type, isDel ? 30 : 55);
            }
            type();
        }
    }

    // 4. Project Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectBoxes = document.querySelectorAll('.portfolio-box');

    if (filterBtns.length && projectBoxes.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projectBoxes.forEach(box => {
                    const categories = box.getAttribute('data-category') || '';
                    if (filter === 'all' || categories.includes(filter)) {
                        box.style.display = 'flex';
                    } else {
                        box.style.display = 'none';
                    }
                });
            });
        });
    }

    // 5. Contact Form Direct Inbox Handling
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.querySelector('#name')?.value || '';
            const email = document.querySelector('#email')?.value || '';
            const subject = document.querySelector('#subject')?.value || 'Portfolio Contact';
            const message = document.querySelector('#message')?.value || '';

            const bodyContent = `Hi Harish,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;

            // Direct Gmail compose URL
            const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=harishvijay0204@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
            
            // Standard mailto URL
            const mailtoUrl = `mailto:harishvijay0204@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;

            // Open Gmail compose directly in a new tab
            const newTab = window.open(gmailComposeUrl, '_blank');

            // If popup was blocked or user prefers local mail client, fall back
            if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
                window.location.href = mailtoUrl;
            }

            // Show friendly notification with direct options
            showInboxNotification(gmailComposeUrl, mailtoUrl);
        });
    }

    function showInboxNotification(gmailUrl, mailtoUrl) {
        let note = document.querySelector('.inbox-notice');
        if (!note) {
            note = document.createElement('div');
            note.className = 'inbox-notice';
            document.body.appendChild(note);
        }

        note.innerHTML = `
            <div class="inbox-notice-content">
                <h4><i class="fas fa-paper-plane"></i> Opening Your Inbox</h4>
                <p>Choose your preferred email service to send the pre-filled message:</p>
                <div class="inbox-links">
                    <a href="${gmailUrl}" target="_blank" class="inbox-btn inbox-gmail">
                        <i class="fab fa-google"></i> Open in Gmail
                    </a>
                    <a href="${mailtoUrl}" class="inbox-btn inbox-mail">
                        <i class="fas fa-envelope"></i> Default Mail App
                    </a>
                </div>
                <button class="inbox-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;

        note.style.display = 'block';
    }
});