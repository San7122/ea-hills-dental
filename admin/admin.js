// =============== DATA ===============
let data = null;
const STORAGE_KEY = 'teahills_fulldata';

const defaultData = {
    branding: { siteName: "Tea Hills Dental Retreat", tagline: "Smile Brighter, Travel Farther", logoEmoji: "🦷", businessType: "Dental Tourism", city: "Ilam", country: "Nepal", address: "Main Road, Ilam, Nepal" },
    stats: { totalPatients: 150, countriesServed: 8, yearsExperience: 5, successRate: 99 },
    hero: { title1: "Smile Brighter,", title2: "Travel Farther", description: "Experience world-class dental care combined with the serene beauty of Nepal's famous tea gardens.", btn1: "View Packages →", btn2: "Book Consultation", badge: "Dental Tourism in Nepal", float1: "Save up to 70%", float2: "✓ 99% Success Rate" },
    about: { founder: "Dr. Bijay Thakur", qualification: "BDS", text: "Tea Hills Dental Retreat combines world-class dental care with the serene beauty of Nepal's famous tea gardens.", mission: "To provide affordable, high-quality dental care combined with unforgettable travel experiences." },
    contact: { phone: "+977-9816313246", whatsapp: "9779816313246", email: "tbijay9@gmail.com", hours: "9 AM - 6 PM" },
    social: { facebook: "", instagram: "", youtube: "", tiktok: "" },
    credentials: { username: "admin", password: "teahills2025" },
    services: [
        { category: "Cosmetic Dentistry", icon: "✨", active: true, items: [{ name: "Veneers", price: 15000, duration: "2-3 visits" }, { name: "Teeth Whitening", price: 5000, duration: "1 hour" }, { name: "Smile Makeover", price: 50000, duration: "Multiple visits" }] },
        { category: "Restorative Dentistry", icon: "🦷", active: true, items: [{ name: "Dental Crowns", price: 8000, duration: "2 visits" }, { name: "Bridges", price: 20000, duration: "2-3 visits" }, { name: "Dental Implants", price: 45000, duration: "3-6 months" }] },
        { category: "General Care", icon: "🩺", active: true, items: [{ name: "Dental Checkup", price: 500, duration: "30 mins" }, { name: "Cleaning & Scaling", price: 1500, duration: "45 mins" }, { name: "Root Canal", price: 6000, duration: "1-2 visits" }] }
    ],
    packages: [
        { name: "Basic Package", subtitle: "Smile & Tea Tour", price: 20000, priceUSD: 150, duration: "1-2 Days", featured: false, active: true, includes: ["Dental Consultation", "Teeth Cleaning", "Tea Garden Tour", "Local Lunch"] },
        { name: "Premium Package", subtitle: "Dental Fix & Explore", price: 33000, priceUSD: 250, duration: "2-3 Days", featured: true, active: true, includes: ["Multiple Treatments", "2-Day Tour", "Homestay", "All Meals", "Airport Pickup"] },
        { name: "Luxury Package", subtitle: "Complete Retreat", price: 53000, priceUSD: 400, duration: "3-5 Days", featured: false, active: true, includes: ["Full Smile Makeover", "3-Night Hotel", "Complete Tour", "Spa Session", "Personal Guide"] }
    ],
    tours: [
        { name: "Kanyam Tea Garden Tour", description: "Walk through famous tea gardens", duration: "3 hours", active: true },
        { name: "Antu Danda Sunrise", description: "Breathtaking Himalayan sunrise", duration: "Half day", active: true },
        { name: "Mai Pokhari Lake", description: "Sacred lake in forest", duration: "Full day", active: true }
    ],
    testimonials: [
        { name: "Rajesh Kumar", location: "Siliguri, India", treatment: "Dental Implants", rating: 5, text: "Amazing experience!", active: true },
        { name: "Sarah Mitchell", location: "Australia", treatment: "Smile Makeover", rating: 5, text: "Highly recommend!", active: true }
    ],
    bookings: [],
    inquiries: []
};

// =============== INIT ===============
function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    data = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultData));
    
    // Merge customer bookings
    const customerBookings = JSON.parse(localStorage.getItem('teahills_bookings') || '[]');
    if (customerBookings.length) {
        data.bookings = [...data.bookings, ...customerBookings];
        localStorage.removeItem('teahills_bookings');
    }
    
    saveData();
    renderAll();
}

function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function saveAllData() { saveData(); showToast('All changes saved!'); }

// =============== AUTH ===============
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const u = document.getElementById('login-username').value;
    const p = document.getElementById('login-password').value;
    const saved = localStorage.getItem(STORAGE_KEY);
    const checkData = saved ? JSON.parse(saved) : defaultData;
    
    if (u === checkData.credentials.username && p === checkData.credentials.password) {
        localStorage.setItem('admin_logged', 'true');
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('dashboard').classList.add('active');
        init();
    } else {
        document.getElementById('login-error').classList.add('show');
    }
});

function logout() { localStorage.removeItem('admin_logged'); location.reload(); }

if (localStorage.getItem('admin_logged') === 'true') {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('dashboard').classList.add('active');
    init();
}

// =============== NAVIGATION ===============
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() { navigateTo(this.dataset.page); });
});

function navigateTo(page) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`)?.classList.add('active');
    const titles = { dashboard: 'Dashboard', branding: 'Branding & Name', hero: 'Hero Section', services: 'Services', packages: 'Packages', tours: 'Tours', testimonials: 'Testimonials', about: 'About', contact: 'Contact', social: 'Social Media', credentials: 'Login Settings', bookings: 'Bookings', inquiries: 'Inquiries' };
    document.getElementById('page-title').textContent = titles[page] || page;
}

// =============== RENDER ===============
function renderAll() {
    renderDashboard(); renderBranding(); renderHero(); renderServices(); renderPackages(); renderTours(); renderTestimonials(); renderAbout(); renderContact(); renderSocial(); renderCredentials(); renderBookings(); renderInquiries();
}

function renderDashboard() {
    document.getElementById('stat-bookings').textContent = data.bookings.length;
    document.getElementById('stat-inquiries').textContent = data.inquiries.length;
    document.getElementById('stat-packages').textContent = data.packages.filter(p => p.active).length;
    document.getElementById('stat-services').textContent = data.services.reduce((a, s) => a + s.items.length, 0);
    document.getElementById('recent-bookings').innerHTML = data.bookings.slice(-5).reverse().map(b => `<tr><td>${b.customerName}</td><td>${b.package || '-'}</td><td>${b.preferredDate || '-'}</td><td><span class="badge ${b.status === 'confirmed' ? 'success' : 'warning'}">${b.status}</span></td></tr>`).join('') || '<tr><td colspan="4" style="text-align:center;color:#697386">No bookings</td></tr>';
}

function renderBranding() {
    document.getElementById('brand-siteName').value = data.branding.siteName || '';
    document.getElementById('brand-tagline').value = data.branding.tagline || '';
    document.getElementById('brand-logoEmoji').value = data.branding.logoEmoji || '';
    document.getElementById('brand-businessType').value = data.branding.businessType || '';
    document.getElementById('brand-city').value = data.branding.city || '';
    document.getElementById('brand-country').value = data.branding.country || '';
    document.getElementById('brand-address').value = data.branding.address || '';
    document.getElementById('brand-totalPatients').value = data.stats.totalPatients || '';
    document.getElementById('brand-countriesServed').value = data.stats.countriesServed || '';
    document.getElementById('brand-yearsExperience').value = data.stats.yearsExperience || '';
    document.getElementById('brand-successRate').value = data.stats.successRate || '';
}

function renderHero() {
    document.getElementById('hero-title1').value = data.hero.title1 || '';
    document.getElementById('hero-title2').value = data.hero.title2 || '';
    document.getElementById('hero-description').value = data.hero.description || '';
    document.getElementById('hero-btn1').value = data.hero.btn1 || '';
    document.getElementById('hero-btn2').value = data.hero.btn2 || '';
    document.getElementById('hero-badge').value = data.hero.badge || '';
    document.getElementById('hero-float1').value = data.hero.float1 || '';
    document.getElementById('hero-float2').value = data.hero.float2 || '';
}

function renderServices() {
    document.getElementById('services-container').innerHTML = data.services.map((srv, i) => `
        <div style="border:1px solid #e3e8ef;border-radius:12px;padding:1rem;margin-bottom:1rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;">
                <h3 style="font-size:.95rem;display:flex;align-items:center;gap:.4rem"><span style="font-size:1.2rem">${srv.icon}</span> ${srv.category}</h3>
                <div class="action-btns">
                    <span class="badge ${srv.active ? 'success' : 'danger'}">${srv.active ? 'Active' : 'Inactive'}</span>
                    <button class="action-btn toggle" onclick="toggleService(${i})">${srv.active ? '🔴' : '🟢'}</button>
                    <button class="action-btn edit" onclick="editService(${i})">✏️</button>
                    <button class="action-btn delete" onclick="deleteService(${i})">🗑️</button>
                </div>
            </div>
            <table style="width:100%;font-size:.8rem"><thead><tr><th>Service</th><th>Price</th><th>Duration</th></tr></thead>
            <tbody>${srv.items.map(item => `<tr><td>${item.name}</td><td>₹${item.price.toLocaleString()}</td><td>${item.duration}</td></tr>`).join('')}</tbody></table>
        </div>
    `).join('') || '<p style="color:#697386;text-align:center">No services</p>';
}

function renderPackages() {
    document.getElementById('packages-table').innerHTML = data.packages.map((pkg, i) => `
        <tr><td><strong>${pkg.name}</strong><br><small style="color:#697386">${pkg.subtitle}</small></td><td>NPR ${pkg.price.toLocaleString()}</td><td>${pkg.duration}</td><td>${pkg.featured ? '⭐' : '-'}</td><td><span class="badge ${pkg.active ? 'success' : 'danger'}">${pkg.active ? 'Active' : 'Off'}</span></td>
        <td class="action-btns"><button class="action-btn toggle" onclick="togglePackage(${i})">${pkg.active ? '🔴' : '🟢'}</button><button class="action-btn edit" onclick="editPackage(${i})">✏️</button><button class="action-btn delete" onclick="deletePackage(${i})">🗑️</button></td></tr>
    `).join('');
}

function renderTours() {
    document.getElementById('tours-table').innerHTML = data.tours.map((t, i) => `
        <tr><td>${t.name}</td><td>${t.duration}</td><td><span class="badge ${t.active ? 'success' : 'danger'}">${t.active ? 'Active' : 'Off'}</span></td>
        <td class="action-btns"><button class="action-btn toggle" onclick="toggleTour(${i})">${t.active ? '🔴' : '🟢'}</button><button class="action-btn edit" onclick="editTour(${i})">✏️</button><button class="action-btn delete" onclick="deleteTour(${i})">🗑️</button></td></tr>
    `).join('');
}

function renderTestimonials() {
    document.getElementById('testimonials-table').innerHTML = data.testimonials.map((t, i) => `
        <tr><td>${t.name}</td><td>${t.location}</td><td>${'⭐'.repeat(t.rating)}</td><td><span class="badge ${t.active ? 'success' : 'danger'}">${t.active ? 'Active' : 'Off'}</span></td>
        <td class="action-btns"><button class="action-btn toggle" onclick="toggleTestimonial(${i})">${t.active ? '🔴' : '🟢'}</button><button class="action-btn edit" onclick="editTestimonial(${i})">✏️</button><button class="action-btn delete" onclick="deleteTestimonial(${i})">🗑️</button></td></tr>
    `).join('');
}

function renderAbout() {
    document.getElementById('about-founder').value = data.about.founder || '';
    document.getElementById('about-qualification').value = data.about.qualification || '';
    document.getElementById('about-text').value = data.about.text || '';
    document.getElementById('about-mission').value = data.about.mission || '';
}

function renderContact() {
    document.getElementById('contact-phone').value = data.contact.phone || '';
    document.getElementById('contact-whatsapp').value = data.contact.whatsapp || '';
    document.getElementById('contact-email').value = data.contact.email || '';
    document.getElementById('contact-hours').value = data.contact.hours || '';
}

function renderSocial() {
    document.getElementById('social-facebook').value = data.social.facebook || '';
    document.getElementById('social-instagram').value = data.social.instagram || '';
    document.getElementById('social-youtube').value = data.social.youtube || '';
    document.getElementById('social-tiktok').value = data.social.tiktok || '';
}

function renderCredentials() {
    document.getElementById('cred-username').value = data.credentials.username || '';
    document.getElementById('cred-password').value = data.credentials.password || '';
}

function renderBookings() {
    document.getElementById('bookings-table').innerHTML = data.bookings.map((b, i) => `
        <tr><td>${b.customerName}</td><td>${b.email}</td><td>${b.phone}</td><td>${b.package || '-'}</td>
        <td><select onchange="updateBookingStatus(${i}, this.value)" style="padding:.25rem;border-radius:4px;font-size:.75rem">
            <option value="pending" ${b.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="completed" ${b.status === 'completed' ? 'selected' : ''}>Completed</option>
        </select></td>
        <td><button class="action-btn delete" onclick="deleteBooking(${i})">🗑️</button></td></tr>
    `).join('') || '<tr><td colspan="6" style="text-align:center">No bookings</td></tr>';
}

function renderInquiries() {
    document.getElementById('inquiries-table').innerHTML = data.inquiries.map((inq, i) => `
        <tr><td>${inq.name}</td><td>${inq.email}</td><td style="max-width:200px">${inq.message}</td>
        <td><select onchange="updateInquiryStatus(${i}, this.value)" style="padding:.25rem;border-radius:4px;font-size:.75rem">
            <option value="new" ${inq.status === 'new' ? 'selected' : ''}>New</option>
            <option value="read" ${inq.status === 'read' ? 'selected' : ''}>Read</option>
            <option value="replied" ${inq.status === 'replied' ? 'selected' : ''}>Replied</option>
        </select></td>
        <td><button class="action-btn delete" onclick="deleteInquiry(${i})">🗑️</button></td></tr>
    `).join('') || '<tr><td colspan="5" style="text-align:center">No inquiries</td></tr>';
}

// =============== FORM HANDLERS ===============
document.getElementById('branding-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.branding.siteName = document.getElementById('brand-siteName').value;
    data.branding.tagline = document.getElementById('brand-tagline').value;
    data.branding.logoEmoji = document.getElementById('brand-logoEmoji').value;
    data.branding.businessType = document.getElementById('brand-businessType').value;
    data.branding.city = document.getElementById('brand-city').value;
    data.branding.country = document.getElementById('brand-country').value;
    data.branding.address = document.getElementById('brand-address').value;
    data.stats.totalPatients = parseInt(document.getElementById('brand-totalPatients').value) || 0;
    data.stats.countriesServed = parseInt(document.getElementById('brand-countriesServed').value) || 0;
    data.stats.yearsExperience = parseInt(document.getElementById('brand-yearsExperience').value) || 0;
    data.stats.successRate = parseInt(document.getElementById('brand-successRate').value) || 0;
    saveData(); showToast('Branding saved!');
});

document.getElementById('hero-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.hero.title1 = document.getElementById('hero-title1').value;
    data.hero.title2 = document.getElementById('hero-title2').value;
    data.hero.description = document.getElementById('hero-description').value;
    data.hero.btn1 = document.getElementById('hero-btn1').value;
    data.hero.btn2 = document.getElementById('hero-btn2').value;
    data.hero.badge = document.getElementById('hero-badge').value;
    data.hero.float1 = document.getElementById('hero-float1').value;
    data.hero.float2 = document.getElementById('hero-float2').value;
    saveData(); showToast('Hero saved!');
});

document.getElementById('about-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.about.founder = document.getElementById('about-founder').value;
    data.about.qualification = document.getElementById('about-qualification').value;
    data.about.text = document.getElementById('about-text').value;
    data.about.mission = document.getElementById('about-mission').value;
    saveData(); showToast('About saved!');
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.contact.phone = document.getElementById('contact-phone').value;
    data.contact.whatsapp = document.getElementById('contact-whatsapp').value;
    data.contact.email = document.getElementById('contact-email').value;
    data.contact.hours = document.getElementById('contact-hours').value;
    saveData(); showToast('Contact saved!');
});

document.getElementById('social-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.social.facebook = document.getElementById('social-facebook').value;
    data.social.instagram = document.getElementById('social-instagram').value;
    data.social.youtube = document.getElementById('social-youtube').value;
    data.social.tiktok = document.getElementById('social-tiktok').value;
    saveData(); showToast('Social links saved!');
});

document.getElementById('credentials-form').addEventListener('submit', function(e) {
    e.preventDefault();
    data.credentials.username = document.getElementById('cred-username').value;
    data.credentials.password = document.getElementById('cred-password').value;
    saveData(); showToast('Credentials updated!');
});

// =============== SERVICE CRUD ===============
let serviceItems = [];

function openServiceModal(index = null) {
    document.getElementById('srv-index').value = index !== null ? index : '';
    if (index !== null) {
        const srv = data.services[index];
        document.getElementById('srv-category').value = srv.category;
        document.getElementById('srv-icon').value = srv.icon;
        serviceItems = [...srv.items];
    } else {
        document.getElementById('srv-category').value = '';
        document.getElementById('srv-icon').value = '';
        serviceItems = [{ name: '', price: 0, duration: '' }];
    }
    renderServiceItems();
    document.getElementById('service-modal').classList.add('active');
}

function editService(i) { openServiceModal(i); }

function renderServiceItems() {
    document.getElementById('service-items-container').innerHTML = serviceItems.map((item, i) => `
        <div class="service-item-row">
            <input type="text" value="${item.name}" onchange="serviceItems[${i}].name=this.value" placeholder="Name">
            <input type="number" value="${item.price}" onchange="serviceItems[${i}].price=parseInt(this.value)||0" placeholder="Price">
            <input type="text" value="${item.duration}" onchange="serviceItems[${i}].duration=this.value" placeholder="Duration">
            <button type="button" class="action-btn delete" onclick="removeServiceItem(${i})">🗑️</button>
        </div>
    `).join('');
}

function addServiceItem() { serviceItems.push({ name: '', price: 0, duration: '' }); renderServiceItems(); }
function removeServiceItem(i) { serviceItems.splice(i, 1); renderServiceItems(); }

function saveService() {
    const index = document.getElementById('srv-index').value;
    const srv = { category: document.getElementById('srv-category').value, icon: document.getElementById('srv-icon').value || '🔹', active: true, items: serviceItems.filter(item => item.name) };
    if (index !== '') data.services[index] = srv;
    else data.services.push(srv);
    saveData(); closeModal('service-modal'); renderServices(); showToast('Service saved!');
}

function toggleService(i) { data.services[i].active = !data.services[i].active; saveData(); renderServices(); }
function deleteService(i) { if(confirm('Delete?')) { data.services.splice(i, 1); saveData(); renderServices(); } }

// =============== PACKAGE CRUD ===============
function openPackageModal(index = null) {
    document.getElementById('pkg-index').value = index !== null ? index : '';
    if (index !== null) {
        const pkg = data.packages[index];
        document.getElementById('pkg-name').value = pkg.name;
        document.getElementById('pkg-subtitle').value = pkg.subtitle;
        document.getElementById('pkg-price').value = pkg.price;
        document.getElementById('pkg-priceUSD').value = pkg.priceUSD;
        document.getElementById('pkg-duration').value = pkg.duration;
        document.getElementById('pkg-featured').value = pkg.featured.toString();
        document.getElementById('pkg-includes').value = (pkg.includes || []).join('\n');
    } else {
        document.getElementById('package-form').reset();
    }
    document.getElementById('package-modal').classList.add('active');
}

function editPackage(i) { openPackageModal(i); }

function savePackage() {
    const index = document.getElementById('pkg-index').value;
    const pkg = {
        name: document.getElementById('pkg-name').value,
        subtitle: document.getElementById('pkg-subtitle').value,
        price: parseInt(document.getElementById('pkg-price').value) || 0,
        priceUSD: parseInt(document.getElementById('pkg-priceUSD').value) || 0,
        duration: document.getElementById('pkg-duration').value,
        featured: document.getElementById('pkg-featured').value === 'true',
        includes: document.getElementById('pkg-includes').value.split('\n').filter(i => i.trim()),
        active: true
    };
    if (index !== '') data.packages[index] = pkg;
    else data.packages.push(pkg);
    saveData(); closeModal('package-modal'); renderPackages(); showToast('Package saved!');
}

function togglePackage(i) { data.packages[i].active = !data.packages[i].active; saveData(); renderPackages(); }
function deletePackage(i) { if(confirm('Delete?')) { data.packages.splice(i, 1); saveData(); renderPackages(); } }

// =============== TOUR CRUD ===============
function openTourModal(index = null) {
    document.getElementById('tour-index').value = index !== null ? index : '';
    if (index !== null) {
        const t = data.tours[index];
        document.getElementById('tour-name').value = t.name;
        document.getElementById('tour-duration').value = t.duration;
        document.getElementById('tour-description').value = t.description;
    } else {
        document.getElementById('tour-form').reset();
    }
    document.getElementById('tour-modal').classList.add('active');
}

function editTour(i) { openTourModal(i); }

function saveTour() {
    const index = document.getElementById('tour-index').value;
    const t = { name: document.getElementById('tour-name').value, duration: document.getElementById('tour-duration').value, description: document.getElementById('tour-description').value, active: true };
    if (index !== '') data.tours[index] = t;
    else data.tours.push(t);
    saveData(); closeModal('tour-modal'); renderTours(); showToast('Tour saved!');
}

function toggleTour(i) { data.tours[i].active = !data.tours[i].active; saveData(); renderTours(); }
function deleteTour(i) { if(confirm('Delete?')) { data.tours.splice(i, 1); saveData(); renderTours(); } }

// =============== TESTIMONIAL CRUD ===============
function openTestimonialModal(index = null) {
    document.getElementById('test-index').value = index !== null ? index : '';
    if (index !== null) {
        const t = data.testimonials[index];
        document.getElementById('test-name').value = t.name;
        document.getElementById('test-location').value = t.location;
        document.getElementById('test-treatment').value = t.treatment;
        document.getElementById('test-rating').value = t.rating;
        document.getElementById('test-text').value = t.text;
    } else {
        document.getElementById('testimonial-form').reset();
    }
    document.getElementById('testimonial-modal').classList.add('active');
}

function editTestimonial(i) { openTestimonialModal(i); }

function saveTestimonial() {
    const index = document.getElementById('test-index').value;
    const t = { name: document.getElementById('test-name').value, location: document.getElementById('test-location').value, treatment: document.getElementById('test-treatment').value, rating: parseInt(document.getElementById('test-rating').value) || 5, text: document.getElementById('test-text').value, active: true };
    if (index !== '') data.testimonials[index] = t;
    else data.testimonials.push(t);
    saveData(); closeModal('testimonial-modal'); renderTestimonials(); showToast('Testimonial saved!');
}

function toggleTestimonial(i) { data.testimonials[i].active = !data.testimonials[i].active; saveData(); renderTestimonials(); }
function deleteTestimonial(i) { if(confirm('Delete?')) { data.testimonials.splice(i, 1); saveData(); renderTestimonials(); } }

// =============== BOOKING/INQUIRY ===============
function updateBookingStatus(i, status) { data.bookings[i].status = status; saveData(); renderBookings(); renderDashboard(); }
function deleteBooking(i) { if(confirm('Delete?')) { data.bookings.splice(i, 1); saveData(); renderBookings(); renderDashboard(); } }
function updateInquiryStatus(i, status) { data.inquiries[i].status = status; saveData(); renderInquiries(); }
function deleteInquiry(i) { if(confirm('Delete?')) { data.inquiries.splice(i, 1); saveData(); renderInquiries(); } }

// =============== UTILITIES ===============
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) { if (e.target === this) closeModal(this.id); });
});
