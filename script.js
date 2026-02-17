// ========== script.js ==========
// FeedAll Website JavaScript

// Global variables
let otpTimer;
let generatedOTP = "";

// On page load
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Add event listeners to login/signup buttons
    document.querySelector('.login-btn').addEventListener('click', showLoginModal);
    document.querySelector('.signup-btn').addEventListener('click', showSignupModal);
    
    // Smooth scrolling for navigation
    setupSmoothScrolling();
    
    // Active nav link highlight
    setupActiveNav();
    
    // Animation for cards
    setupAnimations();
});

// ========== SMOOTH SCROLLING ==========
function setupSmoothScrolling() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if(targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    updateActiveNav(this);
                }
            }
        });
    });
}

// ========== ACTIVE NAV LINK ==========
function setupActiveNav() {
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if(scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function updateActiveNav(clickedLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    clickedLink.classList.add('active');
}

// ========== ANIMATIONS ==========
function setupAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.role-card, .step, .donate-card, .volunteer-card').forEach(element => {
        observer.observe(element);
    });
}

// ========== DONOR FORM FUNCTION ==========
function openDonorForm() {
    // Remove any existing modals first
    const oldModals = ['loginModal', 'signupModal', 'donorModal', 'volunteerModal', 'volunteerLoginModal'];
    oldModals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if(modal) modal.remove();
    });
    
    const donorFormHTML = `
        <div class="modal-overlay show" id="donorModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-utensils"></i> Food Donation Form</h3>
                    <button class="close-modal" onclick="closeModal('donorModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <p>This form will be active soon! For now:</p>
                    
                    <div class="contact-options">
                        <div class="contact-option">
                            <i class="fab fa-whatsapp"></i>
                            <h4>WhatsApp Us</h4>
                            <p>9152475941</p>
                            <a href="https://wa.me/9152475941" class="btn btn-donor" target="_blank">
                                <i class="fab fa-whatsapp"></i> WhatsApp Now
                            </a>
                        </div>
                        
                        <div class="contact-option">
                            <i class="fas fa-phone"></i>
                            <h4>Call Us</h4>
                            <p>24x7 Helpline</p>
                            <a href="tel:+9152475941" class="btn btn-donor">
                                <i class="fas fa-phone"></i> Call Now
                            </a>
                        </div>
                    </div>
                    
                    <div class="form-instructions">
                        <h4><i class="fas fa-info-circle"></i> We Need This Info:</h4>
                        <ul>
                            <li>📍 Pickup Address</li>
                            <li>📸 Food Photo</li>
                            <li>🥗 Food Type (Veg/Non-veg)</li>
                            <li>👥 Quantity (Number of people)</li>
                            <li>⏰ Preferred Pickup Time</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', donorFormHTML);
    document.body.classList.add('modal-open');
}

// ========== VOLUNTEER LOGIN MODAL ==========
function openVolunteerLoginModal() {
    // Remove any existing modals first
    const oldModals = ['loginModal', 'signupModal', 'donorModal', 'volunteerModal', 'volunteerLoginModal'];
    oldModals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if(modal) modal.remove();
    });
    
    const volunteerLoginHTML = `
        <div class="modal-overlay show" id="volunteerLoginModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-hands-helping"></i> Volunteer Login</h3>
                    <button class="close-modal" onclick="closeModal('volunteerLoginModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="volunteer-login-message">
                        <h4>Welcome to FeedAll Volunteer Portal</h4>
                        <p>Only registered volunteers can login. If you are not a volunteer, please sign up first.</p>
                    </div>
                    
                    <div class="auth-form">
                        <div class="form-group">
                            <label><i class="fas fa-user-shield"></i> Volunteer Password</label>
                            <input type="password" id="volunteerPassword" placeholder="Enter team password">
                        </div>
                        <button class="btn btn-volunteer" onclick="volunteerLogin()">
                            <i class="fas fa-hands-helping"></i> Login as Volunteer
                        </button>
                        <p class="note">Only FeedAll team members can access</p>
                    </div>
                    
                    <div class="switch-link">
                        <p><strong>Not a volunteer yet?</strong></p>
                        <a href="#" onclick="showSignupModalForVolunteer()">
                            <i class="fas fa-user-plus"></i> Sign up as volunteer first
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', volunteerLoginHTML);
    document.body.classList.add('modal-open');
}

// ========== VOLUNTEER PORTAL FUNCTION ==========
function openVolunteerPortal() {
    // Remove any existing modals first
    const oldModals = ['loginModal', 'signupModal', 'donorModal', 'volunteerModal', 'volunteerLoginModal'];
    oldModals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if(modal) modal.remove();
    });
    
    const volunteerPortalHTML = `
        <div class="modal-overlay show" id="volunteerModal">
            <div class="modal-content">
                <div class="modal-header" style="background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);">
                    <h3><i class="fas fa-hands-helping"></i> Volunteer Portal</h3>
                    <button class="close-modal" onclick="closeModal('volunteerModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="welcome-msg">
                        <h4>Welcome to FeedAll Team! 👋</h4>
                        <p>Available Pickups in Your Area:</p>
                    </div>
                    
                    <div class="pickup-list">
                        <div class="pickup-item">
                            <h5><i class="fas fa-map-marker-alt" style="color: #2196F3;"></i> Connaught Place</h5>
                            <p>Veg Food • 20 Plates • 2 hours ago</p>
                            <button class="btn btn-volunteer" style="background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);">
                                <i class="fas fa-check-circle"></i> Accept Pickup
                            </button>
                        </div>
                        
                        <div class="pickup-item">
                            <h5><i class="fas fa-map-marker-alt" style="color: #2196F3;"></i> Karol Bagh</h5>
                            <p>Non-veg • 15 Plates • 1 hour ago</p>
                            <button class="btn btn-volunteer" style="background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);">
                                <i class="fas fa-check-circle"></i> Accept Pickup
                            </button>
                        </div>
                        
                        <div class="pickup-item">
                            <h5><i class="fas fa-map-marker-alt" style="color: #2196F3;"></i> Saket</h5>
                            <p>Veg Food • 30 Plates • 30 mins ago</p>
                            <button class="btn btn-volunteer" style="background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);">
                                <i class="fas fa-check-circle"></i> Accept Pickup
                            </button>
                        </div>
                    </div>
                    
                    <div class="volunteer-stats">
                        <h4><i class="fas fa-chart-line" style="color: #2196F3;"></i> Your Stats</h4>
                        <p><strong>Total Deliveries:</strong> 0</p>
                        <p><strong>People Fed:</strong> 0</p>
                    </div>
                    
                    <div class="logout-btn-container">
                        <button class="btn btn-donor" onclick="closeModal('volunteerModal')">
                            <i class="fas fa-sign-out-alt"></i> Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', volunteerPortalHTML);
    document.body.classList.add('modal-open');
}

// ========== AUTH FUNCTIONS ==========
function switchTab(tabId) {
    console.log('Switching to tab:', tabId);
    
    // Hide all tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabId);
    if(selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the clicked button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if(btn.textContent.includes('Phone') && tabId === 'phoneTab') {
            btn.classList.add('active');
        }
        if(btn.textContent.includes('Volunteer') && tabId === 'volunteerTab') {
            btn.classList.add('active');
        }
    });
}

function selectRole(role) {
    console.log('Selected role:', role);
    
    // Remove selected class from all role options
    document.querySelectorAll('.role-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked role option
    const clickedElement = event.target.closest('.role-option');
    if(clickedElement) {
        clickedElement.classList.add('selected');
    }
    
    // Show the corresponding form
    if(role === 'donor') {
        document.getElementById('donorSignup').style.display = 'block';
        document.getElementById('volunteerSignup').style.display = 'none';
    } else if(role === 'volunteer') {
        document.getElementById('volunteerSignup').style.display = 'block';
        document.getElementById('donorSignup').style.display = 'none';
    }
}

function sendLoginOTP() {
    console.log('Sending OTP...');
    const phoneInput = document.getElementById('loginPhone');
    const phone = phoneInput?.value;
    
    if(!phone || phone.length !== 10) {
        alert('Please enter valid 10-digit phone number');
        return;
    }
    
    // Generate random 6-digit OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Show OTP in console (for testing)
    console.log(`OTP for ${phone}: ${generatedOTP}`);
    alert(`OTP sent to ${phone}. Check console for OTP (for testing).`);
    
    // Show OTP input
    const otpGroup = document.getElementById('otpGroup');
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    
    if(otpGroup) otpGroup.style.display = 'block';
    if(sendOtpBtn) sendOtpBtn.style.display = 'none';
    if(verifyOtpBtn) verifyOtpBtn.style.display = 'block';
    
    // Start timer
    startOTPTimer();
}

function startOTPTimer() {
    console.log('Starting OTP timer...');
    
    let timeLeft = 30;
    const timerElement = document.getElementById('otpTimer');
    
    // Clear any existing timer
    if(otpTimer) {
        clearInterval(otpTimer);
    }
    
    otpTimer = setInterval(() => {
        timeLeft--;
        
        if(timerElement) {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if(timeLeft <= 0) {
                clearInterval(otpTimer);
                timerElement.textContent = 'OTP Expired';
                timerElement.classList.add('otp-expired');
                generatedOTP = "";
            }
        }
    }, 1000);
}

function verifyLoginOTP() {
    console.log('Verifying OTP...');
    const enteredOTP = document.getElementById('loginOtp')?.value;
    
    if(!enteredOTP || enteredOTP.length !== 6) {
        alert('Please enter 6-digit OTP');
        return;
    }
    
    if(enteredOTP === generatedOTP) {
        clearInterval(otpTimer);
        alert('Login successful!');
        closeModal('loginModal');
        
        // Update UI for logged in user
        const authButtons = document.querySelector('.auth-buttons .container');
        if(authButtons) {
            authButtons.innerHTML = `
                <div class="user-profile">
                    <i class="fas fa-user-circle"></i>
                    <span>Welcome User!</span>
                </div>
                <button class="auth-btn logout-btn" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            `;
        }
    } else {
        alert('Invalid OTP. Please try again.');
    }
}

function volunteerLogin() {
    console.log('Volunteer login attempt...');
    const password = document.getElementById('volunteerPassword')?.value;
    
    if(password === "feedall123") {
        alert('Volunteer login successful!');
        closeModal('volunteerLoginModal');
        openVolunteerPortal(); // Open volunteer portal
    } else {
        alert('Incorrect password. Only FeedAll team members can access.');
    }
}

// ========== SIGNUP FORM SUBMISSION ==========
function submitDonorSignup() {
    const name = document.getElementById('donorName')?.value;
    const phone = document.getElementById('donorPhone')?.value;
    const city = document.getElementById('donorCity')?.value;
    
    if(!name || !phone || !city) {
        alert('Please fill all fields');
        return;
    }
    
    if(phone.length !== 10) {
        alert('Please enter valid 10-digit phone number');
        return;
    }
    
    alert(`Thank you ${name}! We'll contact you at ${phone} for verification.`);
    closeModal('signupModal');
}

function submitVolunteerSignup() {
    const name = document.getElementById('volunteerName')?.value;
    const phone = document.getElementById('volunteerPhone')?.value;
    const transport = document.getElementById('transportType')?.value;
    
    if(!name || !phone || !transport) {
        alert('Please fill all fields');
        return;
    }
    
    if(phone.length !== 10) {
        alert('Please enter valid 10-digit phone number');
        return;
    }
    
    alert(`Thank you ${name}! We'll call you at ${phone} for interview.`);
    closeModal('signupModal');
}

// ========== SHOW SIGNUP MODAL FOR VOLUNTEER ==========
function showSignupModalForVolunteer() {
    closeModal('volunteerLoginModal');
    showSignupModal();
    
    // Auto-select volunteer role
    setTimeout(() => {
        document.querySelectorAll('.role-option').forEach(opt => {
            if(opt.querySelector('h5').textContent === 'Volunteer') {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });
        
        document.getElementById('volunteerSignup').style.display = 'block';
        document.getElementById('donorSignup').style.display = 'none';
    }, 100);
}

// ========== LOGIN/SIGNUP MODALS ==========
function showLoginModal() {
    // Remove any existing modals first
    const oldModals = ['loginModal', 'signupModal', 'donorModal', 'volunteerModal', 'volunteerLoginModal'];
    oldModals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if(modal) modal.remove();
    });
    
    const loginHTML = `
        <div class="modal-overlay show" id="loginModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-sign-in-alt"></i> Login to FeedAll</h3>
                    <button class="close-modal" onclick="closeModal('loginModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="auth-tabs">
                        <button class="tab-btn active" onclick="switchTab('phoneTab')">Phone Login</button>
                        <button class="tab-btn" onclick="switchTab('volunteerTab')">Volunteer Login</button>
                    </div>
                    
                    <!-- PHONE LOGIN TAB -->
                    <div id="phoneTab" class="auth-tab active">
                        <div class="auth-form">
                            <div class="form-group">
                                <label><i class="fas fa-phone"></i> Enter Phone Number</label>
                                <input type="tel" id="loginPhone" placeholder="9876543210" maxlength="10">
                            </div>
                            <div class="form-group" id="otpGroup" style="display: none;">
                                <label><i class="fas fa-lock"></i> Enter OTP</label>
                                <input type="text" id="loginOtp" placeholder="6 digit OTP" maxlength="6">
                                <p class="otp-timer" id="otpTimer">00:30</p>
                            </div>
                            <button class="btn btn-primary" onclick="sendLoginOTP()" id="sendOtpBtn">
                                <i class="fas fa-paper-plane"></i> Send OTP
                            </button>
                            <button class="btn btn-success" onclick="verifyLoginOTP()" id="verifyOtpBtn" style="display: none;">
                                <i class="fas fa-check"></i> Verify OTP
                            </button>
                        </div>
                    </div>
                    
                    <!-- VOLUNTEER LOGIN TAB -->
                    <div id="volunteerTab" class="auth-tab">
                        <div class="auth-form">
                            <div class="form-group">
                                <label><i class="fas fa-user-shield"></i> Volunteer Password</label>
                                <input type="password" id="volunteerPassword" placeholder="Enter team password">
                            </div>
                            <button class="btn btn-volunteer" onclick="openVolunteerLoginModal()">
                                <i class="fas fa-hands-helping"></i> Login as Volunteer
                            </button>
                            <p class="note">Only FeedAll team members can access</p>
                        </div>
                    </div>
                    
                    <div class="switch-link">
                        <p><strong>Don't have an account?</strong></p>
                        <a href="#" onclick="closeModal('loginModal'); showSignupModal();">
                            <i class="fas fa-user-plus"></i> Sign up now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', loginHTML);
    document.body.classList.add('modal-open');
    
    // Reset OTP variables
    generatedOTP = "";
    if(otpTimer) clearInterval(otpTimer);
}

function showSignupModal() {
    // Remove any existing modals first
    const oldModals = ['loginModal', 'signupModal', 'donorModal', 'volunteerModal', 'volunteerLoginModal'];
    oldModals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if(modal) modal.remove();
    });
    
    const signupHTML = `
        <div class="modal-overlay show" id="signupModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-user-plus"></i> Sign Up for FeedAll</h3>
                    <button class="close-modal" onclick="closeModal('signupModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="role-selection">
                        <h4>Choose Your Role:</h4>
                        <div class="role-options">
                            <div class="role-option" onclick="selectRole('donor')">
                                <i class="fas fa-utensils"></i>
                                <h5>Food Donor</h5>
                                <p>I want to donate leftover food</p>
                            </div>
                            
                            <div class="role-option" onclick="selectRole('volunteer')">
                                <i class="fas fa-hands-helping"></i>
                                <h5>Volunteer</h5>
                                <p>I want to help collect & deliver food</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- DONOR SIGNUP FORM -->
                    <div id="donorSignup" class="signup-form" style="display: none;">
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Full Name</label>
                            <input type="text" id="donorName" placeholder="Your name">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-phone"></i> Phone Number</label>
                            <input type="tel" id="donorPhone" placeholder="10-digit number">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-map-marker-alt"></i> City</label>
                            <input type="text" id="donorCity" placeholder="Your city">
                        </div>
                        <button class="btn btn-donor" onclick="submitDonorSignup()">
                            <i class="fas fa-check"></i> Register as Donor
                        </button>
                    </div>
                    
                    <!-- VOLUNTEER SIGNUP FORM -->
                    <div id="volunteerSignup" class="signup-form" style="display: none;">
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Full Name</label>
                            <input type="text" id="volunteerName" placeholder="Your name">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-phone"></i> Phone Number</label>
                            <input type="tel" id="volunteerPhone" placeholder="10-digit number">
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-bike"></i> Transport Type</label>
                            <select id="transportType">
                                <option value="">Select</option>
                                <option value="bike">Bike/Scooter</option>
                                <option value="car">Car</option>
                                <option value="cycle">Cycle</option>
                            </select>
                        </div>
                        <button class="btn btn-volunteer" onclick="submitVolunteerSignup()">
                            <i class="fas fa-hands-helping"></i> Apply as Volunteer
                        </button>
                        <p class="note">Note: We'll call you for verification</p>
                    </div>
                    
                    <div class="switch-link">
                        <p><strong>Already have an account?</strong></p>
                        <a href="#" onclick="closeModal('signupModal'); showLoginModal();">
                            <i class="fas fa-sign-in-alt"></i> Login here
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', signupHTML);
    document.body.classList.add('modal-open');
}

// ========== MODAL FUNCTIONS ==========
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if(modal) {
        modal.remove();
        document.body.classList.remove('modal-open');
    }
}

// ========== LOGOUT FUNCTION ==========
function logout() {
    const authButtons = document.querySelector('.auth-buttons .container');
    if(authButtons) {
        authButtons.innerHTML = `
            <button class="auth-btn login-btn">
                <i class="fas fa-sign-in-alt"></i> Login
            </button>
            <button class="auth-btn signup-btn">
                <i class="fas fa-user-plus"></i> Sign Up
            </button>
        `;
        
        // Re-add event listeners to new buttons
        setTimeout(() => {
            document.querySelector('.login-btn').addEventListener('click', showLoginModal);
            document.querySelector('.signup-btn').addEventListener('click', showSignupModal);
        }, 100);
    }
    
    alert('Logged out successfully');
}

// ========== ADDITIONAL FUNCTIONS ==========
function acceptPickup(location) {
    alert(`Pickup accepted at ${location}! Details will be sent to your phone.`);
}