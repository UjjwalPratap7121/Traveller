/* ============================================
   TEMPO TRAVELLER INDIA - Complete JavaScript
   ============================================ */

// ---- Navbar Scroll & Back to Top ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    updateActiveNav();
});

// ---- Mobile Menu ----
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

document.getElementById('navLinks').querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
    });
});

// ---- Active Nav Link ----
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;
    const navLinksEl = document.getElementById('navLinks');

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinksEl.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            const activeLink = navLinksEl.querySelector(`a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

// ---- Counter Animation ----
const counters = document.querySelectorAll('.counter');
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;

    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;

    const rect = statsBar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        countersAnimated = true;
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const update = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            update();
        });
    }
}

window.addEventListener('scroll', animateCounters);
animateCounters();

// ---- Trip Type Toggle (Hero Form) ----
document.querySelectorAll('.trip-type').forEach(tt => {
    tt.addEventListener('click', () => {
        document.querySelectorAll('.trip-type').forEach(t => t.classList.remove('active'));
        tt.classList.add('active');
    });
});

// ---- Send enquiry to WhatsApp ----
// shortcut: no backend, so leads go to the owner's WhatsApp; add a form endpoint (e.g. Formspree/Google Sheet) if leads must also be stored.
const WHATSAPP_NUMBER = '919560652495';

function sendToWhatsApp(title, fields) {
    const lines = [`*${title}*`];
    for (const [label, value] of fields) {
        if (value && String(value).trim()) lines.push(`${label}: ${String(value).trim()}`);
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    // Popup blockers can stop window.open; fall back to same-tab navigation.
    if (!window.open(url, '_blank', 'noopener')) window.location.href = url;
}

// ---- Hero Form Submit ----
function submitHeroForm(e) {
    e.preventDefault();
    const f = e.target.elements;
    sendToWhatsApp('Tempo Traveller Quote Request', [
        ['Name', f.name.value],
        ['Mobile', f.phone.value],
        ['Trip Type', f.tripType.value],
        ['Pickup', f.pickup.value],
        ['Destination', f.drop.value],
        ['Travel Date', f.date.value],
        ['Return Date', f.returnDate.value],
        ['Vehicle', f.vehicle.value],
        ['Passengers', f.passengers.value],
    ]);
    showSuccessModal('Your booking enquiry has been prepared on WhatsApp — just press Send. Our fleet manager will reply with the best price quote within 10 minutes.');
    e.target.reset();
    document.querySelectorAll('.trip-type').forEach((t, i) => t.classList.toggle('active', i === 0));
}

// ---- Testimonial Slider ----
let testimonialIndex = 0;
const testimonialTrack = document.getElementById('testimonialTrack');

function slideTestimonials(direction) {
    const cards = document.querySelectorAll('.testimonial-card');
    if (!cards.length) return;
    const cardWidth = cards[0].offsetWidth + 25;
    const maxIndex = cards.length - getVisibleCards();

    testimonialIndex += direction;
    if (testimonialIndex < 0) testimonialIndex = 0;
    if (testimonialIndex > maxIndex) testimonialIndex = maxIndex;

    testimonialTrack.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
}

function getVisibleCards() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    return 3;
}

// ---- FAQ Accordion ----
function toggleFaq(item) {
    const isActive = item.classList.contains('active');
    // Close all first
    document.querySelectorAll('.faq-item').forEach(fi => fi.classList.remove('active'));
    // Toggle clicked
    if (!isActive) item.classList.add('active');
}

// ---- Modal Functions ----
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}

// Close on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ---- Book Vehicle (from fleet cards) ----
function bookVehicle(vehicleName) {
    openModal('bookingModal');
    const vehicleSelect = document.getElementById('bookVehicle');
    if (vehicleSelect) {
        for (let opt of vehicleSelect.options) {
            if (opt.textContent.includes(vehicleName) || opt.value === vehicleName) {
                opt.selected = true;
                break;
            }
        }
    }
}

// ---- Book Route ----
function bookRoute(from, to) {
    openModal('bookingModal');
    const pickupInput = document.getElementById('bookPickup');
    const destInput = document.getElementById('bookDest');
    if (pickupInput) pickupInput.value = from;
    if (destInput) destInput.value = to;
}

// ---- Submit Booking ----
function submitBooking(e) {
    e.preventDefault();
    const val = id => document.getElementById(id)?.value || '';
    const refId = 'TTI' + Date.now().toString().slice(-8);
    const name = val('bookName'), dest = val('bookDest'), vehicle = val('bookVehicle'), date = val('bookDate');

    sendToWhatsApp(`Tempo Traveller Booking Enquiry (${refId})`, [
        ['Name', name],
        ['Mobile', val('bookPhone')],
        ['Email', val('bookEmail')],
        ['Trip Type', e.target.elements.modalTrip.value],
        ['Pickup', val('bookPickup')],
        ['Destination', dest],
        ['Travel Date', date],
        ['Return Date', val('bookReturnDate')],
        ['Vehicle', vehicle],
        ['Passengers', val('bookPassengers')],
        ['Requirements', val('bookRequirements')],
    ]);

    closeModal('bookingModal');

    // Build with textContent: these values are user input.
    const ref = document.getElementById('successRef');
    ref.replaceChildren();
    [['Reference ID', refId], ['Name', name], ['Vehicle', vehicle], ['Destination', dest], ['Date', date]].forEach(([k, v]) => {
        const p = document.createElement('p');
        const b = document.createElement('strong');
        b.textContent = k + ': ';
        p.append(b, v);
        ref.appendChild(p);
    });
    document.getElementById('successMsg').textContent = 'Your enquiry has been prepared on WhatsApp — just press Send. We will reply with the best price quote within 10 minutes.';

    openModal('successModal');
    showToast('🎉 Booking enquiry sent successfully!', 'success');
    e.target.reset();
}

// ---- Contact Form Submit ----
function submitContact(e) {
    e.preventDefault();
    const f = e.target.elements;
    sendToWhatsApp('Website Enquiry', [
        ['Name', f.name.value],
        ['Mobile', f.phone.value],
        ['Email', f.email.value],
        ['Subject', f.subject.value],
        ['Message', f.message.value],
    ]);
    showToast('✅ Message sent successfully! We\'ll get back to you shortly.', 'success');
    e.target.reset();
}

// ---- Success Modal Helper ----
function showSuccessModal(message) {
    document.getElementById('successMsg').textContent = message;
    document.getElementById('successRef').innerHTML = '';
    openModal('successModal');
    showToast('🎉 Enquiry submitted successfully!', 'success');
}

// ---- Toast Notifications ----
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><p>${message}</p>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(50px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ---- Scroll Animations ----
const observerOpts = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOpts);

document.addEventListener('DOMContentLoaded', () => {
    // Animate elements on scroll
    const animElements = document.querySelectorAll(
        '.fleet-card, .route-card, .service-card, .why-card, .amenity-item, .testimonial-card, .faq-item, .stat-card'
    );
    animElements.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.5s ease ${(i % 6) * 0.1}s`;
        observer.observe(el);
    });

    // Set min date for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.setAttribute('min', today);
    });
});

// ---- Keyboard shortcuts ----
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(m => {
            m.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});
