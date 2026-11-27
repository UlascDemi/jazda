// Mobile menu toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Close menu when clicking outside of it
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Lightbox functions
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Optredens: verdeel over komend en afgelopen op basis van de datum
function renderEvents() {
    const upcomingList = document.getElementById('upcoming-events');
    const pastList = document.getElementById('past-events');
    if (!upcomingList || !pastList || typeof EVENTS === 'undefined') return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const parseDate = (str) => {
        const [y, m, d] = str.split('-').map(Number);
        return new Date(y, m - 1, d);
    };

    const events = EVENTS
        .filter(e => e && e.date)
        .map(e => ({ ...e, _date: parseDate(e.date) }));

    const upcoming = events.filter(e => e._date >= today).sort((a, b) => a._date - b._date);
    const past = events.filter(e => e._date < today).sort((a, b) => b._date - a._date);

    const dayFmt = new Intl.DateTimeFormat('nl-NL', { day: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat('nl-NL', { month: 'short' });
    const fullFmt = new Intl.DateTimeFormat('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    const createItem = (event, isPast) => {
        const li = document.createElement('li');
        li.className = 'event-item';

        const dateBox = document.createElement('div');
        dateBox.className = 'event-date';
        const day = document.createElement('span');
        day.className = 'event-day';
        day.textContent = dayFmt.format(event._date);
        const month = document.createElement('span');
        month.className = 'event-month';
        month.textContent = monthFmt.format(event._date).replace('.', '');
        const year = document.createElement('span');
        year.className = 'event-year';
        year.textContent = event._date.getFullYear();
        dateBox.append(day, month, year);

        const details = document.createElement('div');
        details.className = 'event-details';
        const venue = document.createElement('h4');
        if (event.link) {
            const venueLink = document.createElement('a');
            venueLink.href = event.link;
            venueLink.target = '_blank';
            venueLink.rel = 'noopener';
            venueLink.textContent = event.venue || '';
            venue.append(venueLink);
        } else {
            venue.textContent = event.venue || '';
        }
        const meta = document.createElement('p');
        meta.className = 'event-meta';
        let metaText = event.city || '';
        const when = fullFmt.format(event._date);
        metaText += (metaText ? ' · ' : '') + when + (event.time ? ', ' + event.time : '');
        meta.textContent = metaText;
        details.append(venue, meta);
        if (event.info) {
            const info = document.createElement('p');
            info.className = 'event-info';
            let rest = event.info;
            const links = event.infoLinks || {};
            const words = Object.keys(links);
            while (rest) {
                let pos = -1, word = null;
                words.forEach(w => {
                    const i = rest.indexOf(w);
                    if (i !== -1 && (pos === -1 || i < pos)) { pos = i; word = w; }
                });
                if (word === null) { info.append(rest); break; }
                info.append(rest.slice(0, pos));
                const a = document.createElement('a');
                a.href = links[word];
                a.target = '_blank';
                a.rel = 'noopener';
                a.textContent = word;
                info.append(a);
                rest = rest.slice(pos + word.length);
            }
            details.append(info);
        }

        li.append(dateBox, details);

        if (event.link && !isPast) {
            const link = document.createElement('a');
            link.className = 'btn event-btn';
            link.href = event.link;
            link.target = '_blank';
            link.rel = 'noopener';
            link.textContent = event.linkText || 'Tickets';
            li.append(link);
        }

        return li;
    };

    upcoming.forEach(e => upcomingList.append(createItem(e, false)));
    past.forEach(e => pastList.append(createItem(e, true)));

    document.getElementById('upcoming-empty').style.display = upcoming.length ? 'none' : 'block';
    document.getElementById('past-events-group').style.display = past.length ? 'block' : 'none';
}

renderEvents();
