// Replace SUPABASE_ANON_KEY with your active key from gimpzwfwppnhdjxfpgkc
const SUPABASE_URL = "https://gimpzwfwppnhdjxfpgkc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9TYz63yONQSqWaQ8TmtNfA_WyzZCorw";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let currentUserApplications = [];
let allCompanies = [];
let currentQuoteIndex = 0;

const assuranceQuotes = [
    {
        text: "\"Your only job is to take the first step and apply—JOB R US will carefully organize, verify, and forward your documents to your chosen company while you simply wait for the good news.\"",
        author: "— JOB R US Recruitment & Applicant Care Team"
    },
    {
        text: "\"No more jumping from one office to another with folders in hand. Once you submit your application here, our staff handles all your files and sends updates straight to your dashboard.\"",
        author: "— JOB R US Document Facilitation Desk"
    },
    {
        text: "\"Focus on preparing yourself for your future role. Leave the document checking, endorsement, and company coordination to JOB R US—just sit back and wait for your status update.\"",
        author: "— JOB R US Placement Support"
    }
];

// ==================== TOAST & UI HELPERS ====================
function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3800);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
}

function cycleQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % assuranceQuotes.length;
    document.getElementById("quoteText").textContent = assuranceQuotes[currentQuoteIndex].text;
    document.getElementById("quoteAuthor").textContent = assuranceQuotes[currentQuoteIndex].author;
}

// ==================== NAVIGATION & PAGE VIEWS ====================
function switchMainView(viewName, targetSectionId = null) {
    const homeView = document.getElementById("homeView");
    const aboutView = document.getElementById("aboutView");
    const navHomeBtn = document.getElementById("navHomeBtn");
    const navCompaniesBtn = document.getElementById("navCompaniesBtn");
    const navAboutBtn = document.getElementById("navAboutBtn");

    document.getElementById("notifPanel").classList.add("hidden");

    if (viewName === "about") {
        homeView.classList.add("hidden");
        aboutView.classList.remove("hidden");
        navHomeBtn.classList.remove("active");
        navCompaniesBtn.classList.remove("active");
        navAboutBtn.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    aboutView.classList.add("hidden");
    homeView.classList.remove("hidden");
    navAboutBtn.classList.remove("active");

    if (targetSectionId === "companiesSection") {
        navHomeBtn.classList.remove("active");
        navCompaniesBtn.classList.add("active");
        scrollToSection("companiesSection");
    } else {
        navCompaniesBtn.classList.remove("active");
        navHomeBtn.classList.add("active");
        if (targetSectionId) {
            scrollToSection(targetSectionId);
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }
}

function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function showForm(type) {
    const isLogin = type === "login";
    document.getElementById("loginForm").classList.toggle("hidden", !isLogin);
    document.getElementById("registerForm").classList.toggle("hidden", isLogin);
    document.getElementById("tabLogin").classList.toggle("active", isLogin);
    document.getElementById("tabRegister").classList.toggle("active", !isLogin);
}

// ==================== PASSWORD SECURITY METER ====================
function evaluatePassword(password) {
    const hasLower = /[a-z]/.test(password);
    const hasLength = password.length >= 8;
    const hasNumberOrUpper = /[0-9A-Z]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    let score = 0;
    if (hasLower) score++;
    if (hasLength) score++;
    if (hasNumberOrUpper) score++;
    if (hasSpecial) score++;

    return { hasLower, hasLength, hasNumberOrUpper, hasSpecial, score };
}

function checkPasswordStrength() {
    const password = document.getElementById("regPassword").value;
    const result = evaluatePassword(password);

    updateRuleItem("ruleLower", result.hasLower, "At least 1 lowercase letter (a–z)");
    updateRuleItem("ruleLength", result.hasLength, "At least 8 characters long");
    updateRuleItem("ruleNumberOrUpper", result.hasNumberOrUpper, "Contains a number (0–9) or uppercase (A–Z)");
    updateRuleItem("ruleSpecial", result.hasSpecial, "Contains a special character (!@#$%^&*)");

    const label = document.getElementById("strengthLabel");
    const fill = document.getElementById("strengthFill");

    label.className = "";

    if (!password) {
        label.textContent = "Too Short";
        label.classList.add("strength-weak");
        fill.style.width = "10%";
        fill.style.backgroundColor = "#dc2626";
    } else if (result.score <= 1) {
        label.textContent = "Weak";
        label.classList.add("strength-weak");
        fill.style.width = "25%";
        fill.style.backgroundColor = "#dc2626";
    } else if (result.score === 2) {
        label.textContent = "Fair";
        label.classList.add("strength-fair");
        fill.style.width = "50%";
        fill.style.backgroundColor = "#d97706";
    } else if (result.score === 3) {
        label.textContent = "Good (Accepted)";
        label.classList.add("strength-good");
        fill.style.width = "75%";
        fill.style.backgroundColor = "#0284c7";
    } else {
        label.textContent = "Strong";
        label.classList.add("strength-strong");
        fill.style.width = "100%";
        fill.style.backgroundColor = "#059669";
    }

    return result;
}

function updateRuleItem(elementId, isMet, text) {
    const el = document.getElementById(elementId);
    el.classList.toggle("met", isMet);
    el.textContent = `${isMet ? "✓" : "✗"} ${text}`;
}

// ==================== PARTNER COMPANIES DIRECTORY ====================
async function loadCompanies(notify = false) {
    const grid = document.getElementById("publicCompaniesGrid");

    const { data, error } = await supabaseClient
        .from("companies")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        grid.innerHTML = `<div class="empty-state">Unable to load companies: ${escapeHTML(error.message)}</div>`;
        return;
    }

    allCompanies = data || [];
    renderPublicCompanies();
    populateCompanyDropdown();

    if (notify) {
        showToast("Company slot availability updated!", "success");
    }
}

function renderPublicCompanies() {
    const grid = document.getElementById("publicCompaniesGrid");

    if (allCompanies.length === 0) {
        grid.innerHTML = `<div class="empty-state">No partner companies listed yet.</div>`;
        return;
    }

    grid.innerHTML = allCompanies.map(comp => {
        const slots = Number(comp.available_positions || 0);
        let pillClass = "open";
        let pillText = `${slots} Positions Available`;

        if (slots <= 0) {
            pillClass = "full";
            pillText = "Not Available (Full)";
        } else if (slots <= 3) {
            pillClass = "low";
            pillText = `Only ${slots} Left`;
        }

        return `
            <div class="company-card">
                <div class="company-card-img-wrap">
                    <img src="${escapeHTML(comp.image_url)}" alt="${escapeHTML(comp.name)}" class="company-card-img">
                    <span class="slot-pill ${pillClass}">${pillText}</span>
                </div>
                <div class="company-card-body">
                    <h3>${escapeHTML(comp.name)}</h3>
                    <div class="company-industry">${escapeHTML(comp.industry)}</div>
                    <div class="company-location">📍 ${escapeHTML(comp.location)}</div>
                    <p class="company-desc">${escapeHTML(comp.description)}</p>
                    <div class="company-card-footer">
                        ${slots > 0
                            ? `<button type="button" class="btn btn-primary btn-block" onclick="selectCompanyToApply('${escapeHTML(comp.name)}')">Apply to This Company</button>`
                            : `<button type="button" class="btn btn-secondary btn-block" disabled>No Slots — Wait for Updates</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function populateCompanyDropdown() {
    const select = document.getElementById("company");
    if (!select) return;

    const currentSelection = select.value;

    select.innerHTML = `<option value="">-- Choose a Partner Company --</option>` +
        allCompanies.map(comp => {
            const slots = Number(comp.available_positions || 0);
            const statusText = slots > 0
                ? `${slots} available position${slots === 1 ? "" : "s"}`
                : "Not Available / Fully Booked";
            return `<option value="${escapeHTML(comp.name)}">${escapeHTML(comp.name)} (${statusText})</option>`;
        }).join("");

    if (currentSelection) {
        select.value = currentSelection;
        handleCompanySelectChange();
    }
}

function selectCompanyToApply(companyName) {
    const isApplicantLoggedIn = Boolean(localStorage.getItem("jobCurrentUser"));
    const isStaffLoggedIn = localStorage.getItem("jobStaffLoggedIn") === "true";

    if (isStaffLoggedIn) {
        showToast("You are currently signed in as Staff. Logout Staff to apply as a work seeker.", "info");
        return;
    }

    if (!isApplicantLoggedIn) {
        showForm("login");
        scrollToSection("authSection");
        showToast(`Please sign in or create an account first to apply at ${companyName}.`, "info");
        return;
    }

    const select = document.getElementById("company");
    select.value = companyName;
    handleCompanySelectChange();
    scrollToSection("applicationForm");
}

function handleCompanySelectChange() {
    const selectedName = document.getElementById("company").value;
    const previewBox = document.getElementById("selectedCompanyPreview");
    const submitBtn = document.getElementById("submitAppBtn");

    const comp = allCompanies.find(item => item.name === selectedName);

    if (!comp) {
        previewBox.classList.add("hidden");
        previewBox.innerHTML = "";
        submitBtn.disabled = false;
        return;
    }

    const slots = Number(comp.available_positions || 0);
    previewBox.classList.remove("hidden");

    previewBox.innerHTML = `
        <img src="${escapeHTML(comp.image_url)}" alt="${escapeHTML(comp.name)}" class="preview-img">
        <div class="preview-body">
            <h4>${escapeHTML(comp.name)}</h4>
            <p><strong>Industry:</strong> ${escapeHTML(comp.industry)} • <strong>Location:</strong> ${escapeHTML(comp.location)}</p>
            <p style="margin-top:6px; color:#475569;">${escapeHTML(comp.description)}</p>
            <p style="margin-top:8px;">
                <strong>Available Positions:</strong>
                <span class="badge ${slots > 0 ? "badge-success" : "badge-danger"}">
                    ${slots > 0 ? `${slots} Open Slot${slots === 1 ? "" : "s"}` : "0 Slots Remaining"}
                </span>
            </p>
            ${slots <= 0 ? `
                <div class="preview-status-alert">
                    This company is currently not available because all positions have been filled. Please wait for further updates when new job openings become available.
                </div>
            ` : ""}
        </div>
    `;

    submitBtn.disabled = slots <= 0;
}

// ==================== REGISTER & LOGIN ====================
document.getElementById("registerForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const phone = document.getElementById("regPhone").value.trim();

    const strength = checkPasswordStrength();
    if (!strength.hasLower || strength.score < 3) {
        showToast("Please create a stronger password (Good or Strong level with lowercase and extra characters).", "error");
        return;
    }

    const { data: existingUser } = await supabaseClient
        .from("users")
        .select("id")
        .eq("email", email)
        .maybeSingle();

    if (existingUser) {
        showToast("This email address is already registered!", "error");
        return;
    }

    const { error } = await supabaseClient
        .from("users")
        .insert([{ name, email, password, phone }]);

    if (error) {
        showToast("Registration failed: " + error.message, "error");
        return;
    }

    showToast("Account created successfully! Please sign in.", "success");
    this.reset();
    checkPasswordStrength();
    showForm("login");
});

document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const { data: user, error } = await supabaseClient
        .from("users")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .maybeSingle();

    if (error || !user) {
        showToast("Incorrect email or password.", "error");
        return;
    }

    localStorage.setItem("jobCurrentUser", user.id);
    this.reset();
    showToast(`Welcome back, ${user.name}!`, "success");
    showDashboard();
});

// ==================== APPLICANT DASHBOARD & NOTIFICATIONS ====================
async function showDashboard() {
    const userId = Number(localStorage.getItem("jobCurrentUser"));
    if (!userId) {
        logout();
        return;
    }

    const { data: user, error } = await supabaseClient
        .from("users")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

    if (error || !user) {
        logout();
        return;
    }

    document.getElementById("authSection").classList.add("hidden");
    document.getElementById("staffSessionNotice").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    document.getElementById("notifWrapper").classList.remove("hidden");
    document.getElementById("navStaffLink").classList.add("hidden");

    document.getElementById("welcomeName").textContent = user.name;

    document.getElementById("profileInfo").innerHTML = `
        <div class="profile-item"><span>Full Name</span><strong>${escapeHTML(user.name)}</strong></div>
        <div class="profile-item"><span>Email Address</span><strong>${escapeHTML(user.email)}</strong></div>
        <div class="profile-item"><span>Mobile Number</span><strong>${escapeHTML(user.phone)}</strong></div>
    `;

    showApplications(false);
}

async function refreshApplicantPortal() {
    await loadCompanies(false);
    await showApplications(true);
}

async function showApplications(notify = false) {
    const userId = Number(localStorage.getItem("jobCurrentUser"));
    const container = document.getElementById("myApplications");
    container.innerHTML = `<div class="empty-state">Loading your applications...</div>`;

    const { data: applications, error } = await supabaseClient
        .from("applications")
        .select("*")
        .eq("user_id", userId)
        .order("id", { ascending: false });

    if (error) {
        container.innerHTML = `<div class="empty-state">Error loading applications: ${escapeHTML(error.message)}</div>`;
        return;
    }

    currentUserApplications = applications || [];
    updateApplicantStats();
    updateNotificationsUI();
    renderFilteredApplications();

    if (notify) {
        showToast("Dashboard and notifications refreshed!", "success");
    }
}

function getAutomatedStatusMessage(status) {
    switch (status) {
        case "Approved":
            return "We are pleased to inform you that your job application has been approved by our recruitment team. Please stay tuned for further instructions regarding the next hiring step.";
        case "Forwarded to Company":
            return "Good news! Your verified application and submitted documents have been officially forwarded to the partner company for final employer evaluation.";
        case "Interview Scheduled":
            return "Congratulations! Your application has progressed to the interview stage. Please review your scheduled interview date and time below and prepare accordingly.";
        case "Under Review":
            return "Your application is currently being reviewed and verified by JOB R US recruitment staff. Kindly wait for further updates.";
        case "Rejected":
            return "Thank you for your interest and effort in applying. After careful evaluation, we regret to inform you that your application was not selected to move forward at this time.";
        default:
            return "Your application has been received by JOB R US. Please relax and wait while our staff processes and verifies your submitted documents.";
    }
}

function updateNotificationsUI() {
    const unreadApps = currentUserApplications.filter(app => app.is_read === false);
    const badge = document.getElementById("notifBadge");
    const dashCount = document.getElementById("dashNotifCount");
    const list = document.getElementById("notifList");

    dashCount.textContent = unreadApps.length;

    if (unreadApps.length > 0) {
        badge.textContent = unreadApps.length;
        badge.classList.remove("hidden");
    } else {
        badge.classList.add("hidden");
    }

    if (currentUserApplications.length === 0) {
        list.innerHTML = `<div class="empty-state">No notifications yet.</div>`;
        return;
    }

    list.innerHTML = currentUserApplications.map(app => {
        const isUnread = app.is_read === false;
        return `
            <div class="notif-item ${isUnread ? "unread" : ""}">
                <div class="notif-item-top">
                    <span class="status-pill ${getStatusClass(app.status)}">${escapeHTML(app.status)}</span>
                    <span class="notif-time">${isUnread ? "New Update" : escapeHTML(app.date)}</span>
                </div>
                <p>${escapeHTML(getAutomatedStatusMessage(app.status))}</p>
            </div>
        `;
    }).join("");
}

function toggleNotifPanel() {
    const panel = document.getElementById("notifPanel");
    panel.classList.toggle("hidden");
}

async function markAllNotificationsRead() {
    const userId = Number(localStorage.getItem("jobCurrentUser"));
    if (!userId) return;

    const { error } = await supabaseClient
        .from("applications")
        .update({ is_read: true })
        .eq("user_id", userId)
        .eq("is_read", false);

    if (error) {
        showToast("Could not update notifications: " + error.message, "error");
        return;
    }

    currentUserApplications = currentUserApplications.map(app => ({ ...app, is_read: true }));
    updateNotificationsUI();
    showToast("All notifications marked as read.", "success");
}

function updateApplicantStats() {
    document.getElementById("appTotalCount").textContent = currentUserApplications.length;

    document.getElementById("appPendingCount").textContent =
        currentUserApplications.filter(a => a.status === "Pending" || a.status === "Under Review").length;

    document.getElementById("appApprovedCount").textContent =
        currentUserApplications.filter(a => a.status === "Approved" || a.status === "Interview Scheduled").length;

    document.getElementById("appForwardedCount").textContent =
        currentUserApplications.filter(a => a.status === "Forwarded to Company").length;
}

function renderFilteredApplications() {
    const filter = document.getElementById("statusFilterApplicant").value;
    const container = document.getElementById("myApplications");

    const list = filter === "ALL"
        ? currentUserApplications
        : currentUserApplications.filter(app => app.status === filter);

    if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">No applications found for this filter. Use the form on the left to apply!</div>`;
        return;
    }

    container.innerHTML = list.map(app => `
        <div class="application-card">
            <div class="app-card-top">
                <div>
                    <h4>${escapeHTML(app.position)}</h4>
                    <span class="app-company">${escapeHTML(app.company)}</span>
                </div>
                <span class="status-pill ${getStatusClass(app.status)}">${escapeHTML(app.status)}</span>
            </div>

            ${renderProgressStepper(app.status)}

            <div class="app-meta">
                <div><strong>Applied On:</strong> ${escapeHTML(app.date)}</div>
                <div><strong>Education:</strong> ${escapeHTML(app.education)}</div>
                <div><strong>Documents:</strong> ${formatDocLink(app.documents)}</div>
                ${app.forwarded_date ? `<div><strong>Forwarded Date:</strong> ${escapeHTML(app.forwarded_date)}</div>` : ""}
            </div>

            <div class="staff-note-box">
                <strong>Automated Status Notice:</strong>
                <p>${escapeHTML(getAutomatedStatusMessage(app.status))}</p>
                ${app.staff_message ? `
                    <p style="margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1;">
                        <strong>Additional Staff Note:</strong> ${escapeHTML(app.staff_message)}
                    </p>
                ` : ""}
            </div>

            ${app.interview ? `
                <div class="interview-banner">
                    📅 Scheduled Interview: ${escapeHTML(formatDateTime(app.interview))}
                </div>
            ` : ""}
        </div>
    `).join("");
}

function renderProgressStepper(status) {
    if (status === "Rejected") {
        return `
            <div class="progress-steps">
                <div class="step-bar done">1. Submitted</div>
                <div class="step-bar done">2. Reviewed</div>
                <div class="step-bar rejected">3. Not Selected</div>
            </div>
        `;
    }

    const step2Done = ["Under Review", "Approved", "Forwarded to Company", "Interview Scheduled"].includes(status);
    const step3Done = ["Approved", "Forwarded to Company", "Interview Scheduled"].includes(status);

    return `
        <div class="progress-steps">
            <div class="step-bar done">1. Submitted</div>
            <div class="step-bar ${step2Done ? "done" : ""}">2. Staff Review</div>
            <div class="step-bar ${step3Done ? "success" : ""}">3. Approved / Forwarded</div>
        </div>
    `;
}

function getStatusClass(status) {
    switch (status) {
        case "Under Review": return "status-review";
        case "Approved": return "status-approved";
        case "Forwarded to Company": return "status-forwarded";
        case "Interview Scheduled": return "status-interview";
        case "Rejected": return "status-rejected";
        default: return "status-pending";
    }
}

function formatDateTime(value) {
    const parsed = new Date(value);
    if (isNaN(parsed.getTime())) return value;
    return parsed.toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// ==================== SUBMIT JOB APPLICATION & DECREMENT SLOTS ====================
document.getElementById("applicationForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const userId = Number(localStorage.getItem("jobCurrentUser"));
    const { data: user } = await supabaseClient
        .from("users")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

    if (!user) {
        showToast("Please sign in first.", "error");
        return;
    }

    const companyName = document.getElementById("company").value;
    const btn = document.getElementById("submitAppBtn");
    btn.disabled = true;
    btn.textContent = "Checking Available Slots...";

    // Verify latest available slots in Supabase before submitting
    const { data: compData, error: compError } = await supabaseClient
        .from("companies")
        .select("*")
        .eq("name", companyName)
        .maybeSingle();

    if (compError || !compData || Number(compData.available_positions) <= 0) {
        btn.disabled = false;
        btn.textContent = "Submit Application";
        showToast("Sorry, this company has no remaining available positions right now. Please wait for updates.", "error");
        await loadCompanies(false);
        return;
    }

    btn.textContent = "Submitting Application...";

    const newApp = {
        user_id: user.id,
        applicant_name: user.name,
        email: user.email,
        phone: user.phone,
        company: companyName,
        position: document.getElementById("position").value,
        education: document.getElementById("education").value,
        experience: document.getElementById("experience").value.trim(),
        address: document.getElementById("address").value.trim(),
        documents: document.getElementById("documents").value.trim(),
        date: new Date().toLocaleDateString(),
        status: "Pending",
        staff_message: "",
        interview: "",
        forwarded_date: "",
        is_read: true
    };

    const { error } = await supabaseClient
        .from("applications")
        .insert([newApp]);

    if (error) {
        btn.disabled = false;
        btn.textContent = "Submit Application";
        showToast("Failed to submit: " + error.message, "error");
        return;
    }

    // Decrease available positions by 1 for this company
    const updatedSlots = Math.max(0, Number(compData.available_positions) - 1);
    await supabaseClient
        .from("companies")
        .update({ available_positions: updatedSlots })
        .eq("id", compData.id);

    btn.disabled = false;
    btn.textContent = "Submit Application";

    showToast("Application submitted! JOB R US will handle your documents and notify you of updates.", "success");
    this.reset();
    document.getElementById("selectedCompanyPreview").classList.add("hidden");

    await loadCompanies(false);
    await showApplications(false);
});

// ==================== LOGOUT & SESSION RESTORE ====================
function logout() {
    localStorage.removeItem("jobCurrentUser");
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("notifWrapper").classList.add("hidden");
    document.getElementById("notifPanel").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
    document.getElementById("navStaffLink").classList.remove("hidden");
    showForm("login");
    showToast("Signed out successfully.");
}

function logoutStaffFromHome() {
    localStorage.removeItem("jobStaffLoggedIn");
    localStorage.removeItem("jobStaffEmail");
    document.getElementById("staffSessionNotice").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
    document.getElementById("navStaffLink").classList.remove("hidden");
    showForm("login");
    showToast("Staff session signed out.");
}

function formatDocLink(url) {
    if (!url) return "No link provided";
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return `<a href="${escapeHTML(url)}" class="doc-link" target="_blank" rel="noopener noreferrer">Open Submitted Files ↗</a>`;
    }
    return escapeHTML(url);
}

// Initialize page on load
loadCompanies(false);

if (localStorage.getItem("jobStaffLoggedIn") === "true") {
    document.getElementById("authSection").classList.add("hidden");
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("staffSessionNotice").classList.remove("hidden");
    document.getElementById("activeStaffEmail").textContent =
        localStorage.getItem("jobStaffEmail") || "staff@job-r-us.local";
} else if (localStorage.getItem("jobCurrentUser")) {
    showDashboard();
}
