// Replace these two with your actual Supabase Project URL and Anon Key
const SUPABASE_URL = "https://cthoteboynhhcrlizyey.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9TYz63yONQSqWaQ8TmtNfA_WyzZCorw";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const STAFF_EMAIL = "staff@job-r-us.local";
const STAFF_PASSWORD = "ChangeMe123!";

let allApplications = [];

document.getElementById("staffLoginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("staffEmail").value.trim().toLowerCase();
    const password = document.getElementById("staffPassword").value;

    if (email === STAFF_EMAIL && password === STAFF_PASSWORD) {
        // Use localStorage so refreshing or visiting Home does not log out the staff
        localStorage.setItem("jobStaffLoggedIn", "true");
        localStorage.setItem("jobStaffEmail", email);
        this.reset();
        showStaffDashboard();
    } else {
        alert("Incorrect staff email or password!");
    }
});

function showStaffDashboard() {
    document.getElementById("staffLogin").classList.add("hidden");
    document.getElementById("staffDashboard").classList.remove("hidden");
    loadApplications();
}

function staffLogout() {
    localStorage.removeItem("jobStaffLoggedIn");
    localStorage.removeItem("jobStaffEmail");

    document.getElementById("staffDashboard").classList.add("hidden");
    document.getElementById("staffLogin").classList.remove("hidden");
    document.getElementById("staffLoginForm").reset();
}

async function loadApplications() {
    const container = document.getElementById("applicationsList");
    container.innerHTML = "<p>Loading applications from database...</p>";

    const { data, error } = await supabaseClient
        .from("applications")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        container.innerHTML = "<p>Error loading applications: " + escapeHTML(error.message) + "</p>";
        return;
    }

    allApplications = data || [];
    updateSummaryCards();
    filterApplications();
}

function updateSummaryCards() {
    document.getElementById("totalCount").textContent = allApplications.length;

    document.getElementById("pendingCount").textContent =
        allApplications.filter(app => app.status === "Pending").length;

    document.getElementById("approvedCount").textContent =
        allApplications.filter(app =>
            app.status === "Approved" || app.status === "Forwarded to Company"
        ).length;

    document.getElementById("rejectedCount").textContent =
        allApplications.filter(app => app.status === "Rejected").length;
}

function filterApplications() {
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = allApplications.filter(app =>
        [
            app.applicant_name,
            app.email,
            app.company,
            app.position
        ].some(value => String(value || "").toLowerCase().includes(search))
    );

    const container = document.getElementById("applicationsList");

    if (filtered.length === 0) {
        container.innerHTML = "<p>No applications found.</p>";
        return;
    }

    container.innerHTML = filtered.map(app => `
        <div class="applicant-card">
            <h3>${escapeHTML(app.applicant_name)}</h3>

            <p><strong>Email:</strong> ${escapeHTML(app.email)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(app.phone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(app.address)}</p>

            <hr>

            <p><strong>Company:</strong> ${escapeHTML(app.company)}</p>
            <p><strong>Position:</strong> ${escapeHTML(app.position)}</p>
            <p><strong>Education:</strong> ${escapeHTML(app.education)}</p>
            <p><strong>Experience:</strong> ${escapeHTML(app.experience)}</p>
            <p><strong>Required Documents:</strong> ${formatDocLink(app.documents)}</p>
            <p><strong>Application Date:</strong> ${escapeHTML(app.date)}</p>

            <p><strong>Current Status:</strong>
                <span class="status-text">${escapeHTML(app.status)}</span>
            </p>

            <p><strong>Forwarded Date:</strong>
                ${escapeHTML(app.forwarded_date || "Not forwarded yet")}
            </p>

            <hr>

            <label>Update Application Status</label>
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

            <label>Staff Message for Applicant</label>
            <textarea id="message-${app.id}" placeholder="Write an update or message...">${escapeHTML(app.staff_message || "")}</textarea>

            <label>Interview Date and Time</label>
            <input type="datetime-local" id="interview-${app.id}" value="${escapeHTML(app.interview || "")}">

            <div class="actions">
                <button class="approve" onclick="quickSetStatus(${app.id}, 'Approved')">
                    Approve
                </button>

                <button class="reject" onclick="quickSetStatus(${app.id}, 'Rejected')">
                    Reject
                </button>

                <button class="forward" onclick="forwardApplication(${app.id})">
                    Forward to Company
                </button>

                <button onclick="updateApplication(${app.id})">
                    Save All Changes
                </button>

                <button class="email-button" onclick="sendInterviewEmail(${app.id})">
                    Prepare Email
                </button>
            </div>
        </div>
    `).join("");
}

// Quick Approve or Reject button
async function quickSetStatus(id, newStatus) {
    const staffMessage = document.getElementById(`message-${id}`).value.trim();

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: newStatus,
            staff_message: staffMessage
        })
        .eq("id", id);

    if (error) {
        alert("Failed to update status: " + error.message);
        return;
    }

    alert(`Application marked as ${newStatus}!`);
    loadApplications();
}

// Save dropdown status, message, and interview schedule
async function updateApplication(id) {
    const status = document.getElementById(`status-${id}`).value;
    const staffMessage = document.getElementById(`message-${id}`).value.trim();
    const interview = document.getElementById(`interview-${id}`).value;

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: status,
            staff_message: staffMessage,
            interview: interview
        })
        .eq("id", id);

    if (error) {
        alert("Failed to save changes: " + error.message);
        return;
    }

    alert("Application updated successfully!");
    loadApplications();
}

// Forward application & documents to company
async function forwardApplication(id) {
    const app = allApplications.find(item => item.id === id);
    if (!app) return;

    if (!confirm(`Forward this application and documents to ${app.company}?`)) {
        return;
    }

    const staffMessage = document.getElementById(`message-${id}`).value.trim();
    const forwardedDate = new Date().toLocaleDateString();

    const { error } = await supabaseClient
        .from("applications")
        .update({
            status: "Forwarded to Company",
            forwarded_date: forwardedDate,
            staff_message: staffMessage || `Your application and documents have been forwarded to ${app.company}.`
        })
        .eq("id", id);

    if (error) {
        alert("Failed to forward application: " + error.message);
        return;
    }

    alert("Application and documents marked as forwarded to the company!");
    loadApplications();
}

function sendInterviewEmail(id) {
    const app = allApplications.find(item => item.id === id);
    if (!app) return;

    const interview = document.getElementById(`interview-${id}`).value;

    if (!interview) {
        alert("Please enter the interview date and time first.");
        return;
    }

    const date = new Date(interview).toLocaleString();
    const subject = encodeURIComponent("JOB R US - Interview Invitation");
    const body = encodeURIComponent(
        `Dear ${app.applicant_name},\n\n` +
        `Congratulations! You are invited for an interview.\n\n` +
        `Company: ${app.company}\n` +
        `Position: ${app.position}\n` +
        `Interview Schedule: ${date}\n\n` +
        `Please be guided accordingly.\n\n` +
        `JOB R US Staff`
    );

    window.location.href = `mailto:${encodeURIComponent(app.email)}?subject=${subject}&body=${body}`;
}

function formatDocLink(url) {
    if (!url) return "No link provided";
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">View Submitted Documents</a>`;
    }
    return escapeHTML(url);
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

// Keep staff logged in on page refresh
if (localStorage.getItem("jobStaffLoggedIn") === "true") {
    showStaffDashboard();
}
