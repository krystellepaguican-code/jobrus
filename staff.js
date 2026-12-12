// Replace SUPABASE_ANON_KEY with your active key from gimpzwfwppnhdjxfpgkc
const SUPABASE_URL = "https://gimpzwfwppnhdjxfpgkc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9TYz63yONQSqWaQ8TmtNfA_WyzZCorw";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const ADMIN_USERNAME = "krystellepaguican@admin";
const ADMIN_PASSWORD = "paguican2004";

let allApplications = [];
let allCompanies = [];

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

// ==================== ADMIN AUTHENTICATION ====================
document.getElementById("staffLoginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("staffUsername").value.trim().toLowerCase();
    const password = document.getElementById("staffPassword").value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        localStorage.setItem("jobAdminLoggedIn", "true");
        localStorage.setItem("jobAdminUsername", username);
        this.reset();
        showToast("Signed in to Admin Console!", "success");
        showStaffDashboard();
    } else {
        showToast("Incorrect admin username or password.", "error");
    }
});

function showStaffDashboard() {
    document.getElementById("staffLogin").classList.add("hidden");
    document.getElementById("staffDashboard").classList.remove("hidden");
    const adminUser = localStorage.getItem("jobAdminUsername") || ADMIN_USERNAME;
    document.getElementById("staffUserLabel").textContent = `@${adminUser}`;

    loadCompanySlots();
    loadApplications(false);
}

function staffLogout() {
    localStorage.removeItem("jobAdminLoggedIn");
    localStorage.removeItem("jobAdminUsername");

    document.getElementById("staffDashboard").classList.add("hidden");
    document.getElementById("staffLogin").classList.remove("hidden");
    document.getElementById("staffLoginForm").reset();
    showToast("Admin session signed out.");
}

async function refreshStaffConsole() {
    await loadCompanySlots();
    await loadApplications(true);
}

// ==================== ADD NEW PARTNER COMPANY ====================
document.getElementById("addCompanyForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("newCompanyName").value.trim();
    const industry = document.getElementById("newCompanyIndustry").value.trim();
    const location = document.getElementById("newCompanyLocation").value.trim();
    const imageUrl = document.getElementById("newCompanyImage").value.trim();
    const description = document.getElementById("newCompanyDesc").value.trim();
    const availablePositions = Number(document.getElementById("newCompanySlots").value);

    if (isNaN(availablePositions) || availablePositions < 0 || availablePositions > 20) {
        showToast("Available positions must be between 0 and 20.", "error");
        return;
    }

    const { data: existingComp } = await supabaseClient
        .from("companies")
        .select("id")
        .eq("name", name)
        .maybeSingle();

    if (existingComp) {
        showToast("A partner company with that name already exists.", "error");
        return;
    }

    const btn = document.getElementById("addCompanyBtn");
    btn.disabled = true;
    btn.textContent = "Saving Company...";

    const { error } = await supabaseClient
        .from("companies")
        .insert([{
            name,
            industry,
            location,
            description,
            image_url: imageUrl,
            available_positions: availablePositions
        }]);

    btn.disabled = false;
    btn.textContent = "+ Add Partner Company";

    if (error) {
        showToast("Failed to add company: " + error.message, "error");
        return;
    }

    showToast(`${name} added to partner companies!`, "success");
    this.reset();
    document.getElementById("newCompanySlots").value = 8;
    await loadCompanySlots();
});

// ==================== PARTNER COMPANY AVAILABLE POSITIONS MANAGER ====================
async function loadCompanySlots() {
    const container = document.getElementById("companySlotsManager");

    const { data, error } = await supabaseClient
        .from("companies")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        container.innerHTML = `<div class="empty-state">Error loading partner companies: ${escapeHTML(error.message)}</div>`;
        return;
    }

    allCompanies = data || [];
    renderCompanySlotsManager();
}

function renderCompanySlotsManager() {
    const container = document.getElementById("companySlotsManager");

    if (allCompanies.length === 0) {
        container.innerHTML = `<div class="empty-state">No companies found in database. Run database.sql in Supabase first.</div>`;
        return;
    }

    container.innerHTML = allCompanies.map(comp => {
        const slots = Number(comp.available_positions || 0);
        let badgeClass = "badge-success";
        let badgeText = `${slots} Open`;

        if (slots <= 0) {
            badgeClass = "badge-danger";
            badgeText = "Full / Locked";
        } else if (slots <= 3) {
            badgeClass = "badge-warning";
            badgeText = `${slots} Left`;
        }

        return `
            <div class="slot-card">
                <img src="${escapeHTML(comp.image_url)}" alt="${escapeHTML(comp.name)}" class="slot-card-img">
                <div class="slot-card-body">
                    <div class="slot-card-header">
                        <h4>${escapeHTML(comp.name)}</h4>
                        <span class="badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <p class="slot-industry">${escapeHTML(comp.industry)}</p>

                    <div class="slot-input-row">
                        <input type="number" id="slots-input-${comp.id}" min="0" max="20" value="${slots}" title="Set available positions (0 to 20)">
                        <button type="button" class="btn btn-primary btn-sm" onclick="updateCompanySlots(${comp.id})">Save</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

async function updateCompanySlots(companyId) {
    const input = document.getElementById(`slots-input-${companyId}`);
    const newSlots = Number(input.value);

    if (isNaN(newSlots) || newSlots < 0 || newSlots > 20) {
        showToast("Available positions must be between 0 and 20.", "error");
        return;
    }

    const { error } = await supabaseClient
        .from("companies")
        .update({ available_positions: newSlots })
        .eq("id", companyId);

    if (error) {
        showToast("Failed to update slots: " + error.message, "error");
        return;
    }

    showToast(
        newSlots === 0
            ? "Company slots set to 0. Applications are now locked for this company."
            : `Updated available positions to ${newSlots}!`,
        "success"
    );
    await loadCompanySlots();
}

// ==================== APPLICATIONS MANAGEMENT & NOTIFICATIONS ====================
async function loadApplications(notify = false) {
    const container = document.getElementById("applicationsList");
    container.innerHTML = `<div class="empty-state">Loading applications from Supabase...</div>`;

    const { data, error } = await supabaseClient
        .from("applications")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        container.innerHTML = `<div class="empty-state">Error loading applications: ${escapeHTML(error.message)}</div>`;
        return;
    }

    allApplications = data || [];
    updateSummaryCards();
    filterApplications();

    if (notify) {
        showToast("Applications list refreshed!", "success");
    }
}

function updateSummaryCards() {
    document.getElementById("totalCount").textContent = allApplications.length;

    document.getElementById("pendingCount").textContent =
        allApplications.filter(app => app.status === "Pending" || app.status === "Under Review").length;

    document.getElementById("approvedCount").textContent =
        allApplications.filter(app =>
            app.status === "Approved" ||
            app.status === "Forwarded to Company" ||
            app.status === "Interview Scheduled"
        ).length;

    document.getElementById("rejectedCount").textContent =
        allApplications.filter(app => app.status === "Rejected").length;
}

function filterApplications() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilterStaff").value;

    const filtered = allApplications.filter(app => {
        const matchesSearch = [
            app.applicant_name,
            app.username,
            app.company,
            app.position
        ].some(value => String(value || "").toLowerCase().includes(search));

        const matchesStatus = statusFilter === "ALL" || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const container = document.getElementById("applicationsList");

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-state">No matching job applications found.</div>`;
        return;
    }

    container.innerHTML = filtered.map(app => `
        <div class="applicant-card">
            <div class="applicant-header">
                <div>
                    <h3>${escapeHTML(app.applicant_name)}</h3>
                    <span class="applicant-role">${escapeHTML(app.position)} • ${escapeHTML(app.company)}</span>
                </div>
                <span class="status-pill ${getStatusClass(app.status)}">${escapeHTML(app.status)}</span>
            </div>

            <div class="applicant-body">
                <div class="details-box">
                    <p><strong>Username:</strong> @${escapeHTML(app.username)}</p>
                    <p><strong>Mobile:</strong> ${escapeHTML(app.phone)}</p>
                    <p><strong>Address:</strong> ${escapeHTML(app.address)}</p>
                    <p><strong>Education:</strong> ${escapeHTML(app.education)}</p>
                    <p><strong>Experience:</strong> ${escapeHTML(app.experience)}</p>
                    <p><strong>Date Applied:</strong> ${escapeHTML(app.date)}</p>
                    <p><strong>Forwarded Date:</strong> ${escapeHTML(app.forwarded_date || "Not forwarded yet")}</p>
                    ${formatDocButton(app.documents)}
                </div>

                <div class="controls-box">
                    <div>
                        <label for="status-${app.id}">Application Status</label>
                        <select id="status-${app.id}">
                            ${[
                                "Pending",
                                "Under Review",
                                "Approved",
                                "Forwarded to Company",
                                "Interview Scheduled",
                                "Rejected"
                            ].map(status => `
                                <option value="${status}" ${app.status === status ? "selected" : ""}>
                                    ${status}
                                </option>
                            `).join("")}
                        </select>
                    </div>

                    <div>
                        <label for="message-${app.id}">Additional Admin Note (Optional)</label>
                        <textarea id="message-${app.id}" placeholder="Optional extra instructions (automated status notice is already sent automatically)...">${escapeHTML(app.staff_message || "")}</textarea>
                    </div>

                    <div>
                        <label for="interview-${app.id}">Interview Date &amp; Time</label>
                        <input type="datetime-local" id="interview-${app.id}" value="${escapeHTML(app.interview || "")}">
                    </div>

                    <div class="action-buttons">
                        <button type="button" class="btn btn-approve" onclick="quickSetStatus(${app.id}, 'Approved')">
                            ✓ Approve
                        </button>

                        <button type="button" class="btn btn-reject" onclick="quickSetStatus(${app.id}, 'Rejected')">
                            ✕ Reject
                        </button>

                        <button type="button" class="btn btn-forward" onclick="forwardApplication(${app.id})">
                            → Forward to Company
                        </button>

                        <button type="button" class="btn btn-primary" onclick="updateApplication(${app.id})">
                            Save All Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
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

async function quickSetStatus(id, newStatus) {
    const staffMessage = document.getElementById(`message-${id}`).value.trim();

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: newStatus,
            staff_message: staffMessage,
            is_read: false
        })
        .eq("id", id);

    if (error) {
        showToast("Update failed: " + error.message, "error");
        return;
    }

    showToast(`Application marked as ${newStatus} and applicant notified!`, "success");
    loadApplications(false);
}

async function updateApplication(id) {
    const status = document.getElementById(`status-${id}`).value;
    const staffMessage = document.getElementById(`message-${id}`).value.trim();
    const interview = document.getElementById(`interview-${id}`).value;

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: status,
            staff_message: staffMessage,
            interview: interview,
            is_read: false
        })
        .eq("id", id);

    if (error) {
        showToast("Failed to save changes: " + error.message, "error");
        return;
    }

    showToast("Changes saved and applicant notified!", "success");
    loadApplications(false);
}

async function forwardApplication(id) {
    const app = allApplications.find(item => item.id === id);
    if (!app) return;

    if (!confirm(`Forward ${app.applicant_name}'s verified documents to ${app.company}?`)) {
        return;
    }

    const staffMessage = document.getElementById(`message-${id}`).value.trim();
    const forwardedDate = new Date().toLocaleDateString();

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: "Forwarded to Company",
            forwarded_date: forwardedDate,
            staff_message: staffMessage,
            is_read: false
        })
        .eq("id", id);

    if (error) {
        showToast("Forwarding failed: " + error.message, "error");
        return;
    }

    showToast(`Forwarded to ${app.company} and applicant notified!`, "success");
    loadApplications(false);
}

function formatDocButton(url) {
    if (!url) return `<span style="color:#64748b;">No documents link attached</span>`;
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return `<a href="${escapeHTML(url)}" class="doc-btn" target="_blank" rel="noopener noreferrer">📄 View Submitted Documents ↗</a>`;
    }
    return escapeHTML(url);
}

// Keep admin logged in on page refresh
if (localStorage.getItem("jobAdminLoggedIn") === "true") {
    showStaffDashboard();
}
