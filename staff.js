const SUPABASE_URL = "https://gimpzwfwppnhdjxfpgkc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9TYz63yONQSqWaQ8TmtNfA_WyzZCorw";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const ADMIN_USERNAME = "krystellepaguican@admin";
const ADMIN_PASSWORD = "paguican2004";

const EYE_OPEN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`;

let allApplications = [];
let allCompanies = [];
let uploadedCompanyImageDataUrl = "";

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
    btn.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
    btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    btn.title = isHidden ? "Hide password" : "Show password";
}

function formatSlotLabel(count) {
    const n = Number(count) || 0;
    return `${n} ${n === 1 ? "slot" : "slots"}`;
}

function normalizePositionSlots(comp) {
    let raw = comp.position_slots;
    if (typeof raw === "string") {
        try {
            raw = JSON.parse(raw);
        } catch {
            raw = [];
        }
    }

    if (Array.isArray(raw) && raw.length > 0) {
        return raw.map(item => ({
            position: String(item.position || "").trim(),
            slots: Math.max(0, Math.floor(Number(item.slots) || 0))
        })).filter(item => item.position);
    }

    const fallbackSlots = Math.max(0, Math.floor(Number(comp.available_positions) || 0));
    return [{ position: "General Staff", slots: fallbackSlots }];
}

function getTotalCompanySlots(comp) {
    const posList = normalizePositionSlots(comp);
    if (posList.length > 0) {
        return posList.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.slots) || 0)), 0);
    }
    return Math.max(0, Math.floor(Number(comp.available_positions) || 0));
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

// ==================== PHOTO UPLOAD & POSITION ROW BUILDER ====================
function previewNewCompanyPhoto(event) {
    const file = event.target.files && event.target.files[0];
    const wrap = document.getElementById("newCompanyPhotoPreviewWrap");
    const img = document.getElementById("newCompanyPhotoPreview");

    if (!file) {
        uploadedCompanyImageDataUrl = "";
        wrap.classList.add("hidden");
        img.src = "";
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const rawDataUrl = e.target.result;
        const tempImg = new Image();
        tempImg.onload = function() {
            const maxWidth = 800;
            const scale = tempImg.width > maxWidth ? maxWidth / tempImg.width : 1;
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(tempImg.width * scale);
            canvas.height = Math.round(tempImg.height * scale);

            const ctx = canvas.getContext("2d");
            ctx.drawImage(tempImg, 0, 0, canvas.width, canvas.height);

            uploadedCompanyImageDataUrl = canvas.toDataURL("image/jpeg", 0.78);
            img.src = uploadedCompanyImageDataUrl;
            wrap.classList.remove("hidden");
        };
        tempImg.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
}

function addNewPositionRow() {
    const container = document.getElementById("newCompanyPositionsContainer");
    const row = document.createElement("div");
    row.className = "pos-builder-row";
    row.innerHTML = `
        <input type="text" class="new-pos-name" placeholder="Position (e.g., Bagger / Helper)" required>
        <input type="number" class="new-pos-slots" min="0" step="1" value="1" placeholder="Slots" required>
        <button type="button" class="btn btn-secondary btn-sm" onclick="removeNewPositionRow(this)" title="Remove row">✕</button>
    `;
    container.appendChild(row);
}

function removeNewPositionRow(btn) {
    const container = document.getElementById("newCompanyPositionsContainer");
    const rows = container.querySelectorAll(".pos-builder-row");
    if (rows.length <= 1) {
        showToast("At least 1 position row is required.", "error");
        return;
    }
    btn.closest(".pos-builder-row").remove();
}

// ==================== ADD NEW PARTNER COMPANY ====================
document.getElementById("addCompanyForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("newCompanyName").value.trim();
    const industry = document.getElementById("newCompanyIndustry").value.trim();
    const location = document.getElementById("newCompanyLocation").value.trim();
    const description = document.getElementById("newCompanyDesc").value.trim();

    if (!uploadedCompanyImageDataUrl) {
        showToast("Please upload a company photo first.", "error");
        return;
    }

    const posRows = [...document.querySelectorAll("#newCompanyPositionsContainer .pos-builder-row")];
    const positionSlots = [];

    for (const row of posRows) {
        const posName = row.querySelector(".new-pos-name").value.trim();
        const posSlots = Number(row.querySelector(".new-pos-slots").value);

        if (!posName) continue;
        if (isNaN(posSlots) || posSlots < 0) {
            showToast(`Slots for ${posName} must be 0 or higher.`, "error");
            return;
        }

        positionSlots.push({ position: posName, slots: Math.floor(posSlots) });
    }

    if (positionSlots.length === 0) {
        showToast("Please enter at least one valid job position.", "error");
        return;
    }

    const totalSlots = positionSlots.reduce((sum, item) => sum + item.slots, 0);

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
            image_url: uploadedCompanyImageDataUrl,
            position_slots: positionSlots,
            available_positions: totalSlots
        }]);

    btn.disabled = false;
    btn.textContent = "+ Add Partner Company";

    if (error) {
        showToast("Failed to add company: " + error.message, "error");
        return;
    }

    showToast(`${name} added with ${formatSlotLabel(totalSlots)} across ${positionSlots.length} position(s)!`, "success");
    this.reset();
    uploadedCompanyImageDataUrl = "";
    document.getElementById("newCompanyPhotoPreviewWrap").classList.add("hidden");
    document.getElementById("newCompanyPositionsContainer").innerHTML = `
        <div class="pos-builder-row">
            <input type="text" class="new-pos-name" placeholder="Position (e.g., Cashier)" required>
            <input type="number" class="new-pos-slots" min="0" step="1" value="4" placeholder="Slots" required>
            <button type="button" class="btn btn-secondary btn-sm" onclick="removeNewPositionRow(this)" title="Remove row">✕</button>
        </div>
    `;
    await loadCompanySlots();
});

// ==================== PARTNER COMPANY SLOTS, ADD/REMOVE POSITION & DELETE MANAGER ====================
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

    allCompanies = (data || []).map(comp => ({
        ...comp,
        position_slots: normalizePositionSlots(comp)
    }));
    renderCompanySlotsManager();
}

function renderCompanySlotsManager() {
    const container = document.getElementById("companySlotsManager");

    if (allCompanies.length === 0) {
        container.innerHTML = `<div class="empty-state">No partner companies in database. Add one above or run database.sql.</div>`;
        return;
    }

    container.innerHTML = allCompanies.map(comp => {
        const posList = normalizePositionSlots(comp);
        const totalSlots = getTotalCompanySlots(comp);

        let badgeClass = "badge-success";
        let badgeText = `${formatSlotLabel(totalSlots)} Open`;

        if (totalSlots <= 0) {
            badgeClass = "badge-danger";
            badgeText = "Full / 0 slots";
        } else if (totalSlots <= 3) {
            badgeClass = "badge-warning";
            badgeText = `${formatSlotLabel(totalSlots)} Left`;
        }

        return `
            <div class="slot-card">
                <img src="${escapeHTML(comp.image_url)}" alt="${escapeHTML(comp.name)}" class="slot-card-img">
                <div class="slot-card-body">
                    <div class="slot-card-header">
                        <h4>${escapeHTML(comp.name)}</h4>
                        <span class="badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <p class="slot-industry">${escapeHTML(comp.industry)} • ${escapeHTML(comp.location)}</p>

                    <div class="admin-pos-list">
                        ${posList.map((item, idx) => `
                            <div class="admin-pos-row">
                                <span class="admin-pos-label">${escapeHTML(item.position)}</span>
                                <div class="admin-pos-controls">
                                    <input
                                        type="number"
                                        id="pos-slot-${comp.id}-${idx}"
                                        min="0"
                                        step="1"
                                        value="${item.slots}"
                                        title="Slots for ${escapeHTML(item.position)}"
                                    >
                                    <button
                                        type="button"
                                        class="btn-remove-pos"
                                        onclick="removePositionFromCompany(${comp.id}, ${idx})"
                                        title="Remove ${escapeHTML(item.position)}"
                                    >✕</button>
                                </div>
                            </div>
                        `).join("")}
                    </div>

                    <div class="existing-add-pos-box">
                        <input
                            type="text"
                            id="new-pos-name-${comp.id}"
                            placeholder="Add new position..."
                        >
                        <input
                            type="number"
                            id="new-pos-slots-${comp.id}"
                            min="0"
                            step="1"
                            value="1"
                            placeholder="Slots"
                            title="Slots for new position"
                        >
                        <button
                            type="button"
                            class="btn btn-secondary btn-sm"
                            onclick="addPositionToCompany(${comp.id})"
                        >+ Add</button>
                    </div>

                    <div class="slot-card-actions">
                        <button type="button" class="btn btn-primary btn-sm" onclick="updateCompanyPositionSlots(${comp.id})">
                            Save Slots
                        </button>
                        <button type="button" class="btn btn-delete btn-sm" onclick="deleteCompany(${comp.id}, '${escapeHTML(comp.name)}')">
                            Delete Company
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function readCurrentCardPositions(companyId) {
    const comp = allCompanies.find(c => c.id === companyId);
    if (!comp) return null;

    const posList = normalizePositionSlots(comp);
    const updatedPositions = [];

    for (let i = 0; i < posList.length; i++) {
        const input = document.getElementById(`pos-slot-${companyId}-${i}`);
        const val = Number(input ? input.value : posList[i].slots);

        if (isNaN(val) || val < 0) {
            showToast(`Slots for ${posList[i].position} must be 0 or higher.`, "error");
            return null;
        }

        updatedPositions.push({
            position: posList[i].position,
            slots: Math.floor(val)
        });
    }

    return updatedPositions;
}

async function addPositionToCompany(companyId) {
    const comp = allCompanies.find(c => c.id === companyId);
    if (!comp) return;

    const nameInput = document.getElementById(`new-pos-name-${companyId}`);
    const slotsInput = document.getElementById(`new-pos-slots-${companyId}`);

    const newPosName = nameInput ? nameInput.value.trim() : "";
    const newPosSlots = Number(slotsInput ? slotsInput.value : 0);

    if (!newPosName) {
        showToast("Please enter a position name to add.", "error");
        if (nameInput) nameInput.focus();
        return;
    }

    if (isNaN(newPosSlots) || newPosSlots < 0) {
        showToast("Slots for the new position must be 0 or higher.", "error");
        return;
    }

    const currentPositions = readCurrentCardPositions(companyId);
    if (!currentPositions) return;

    if (currentPositions.some(p => p.position.toLowerCase() === newPosName.toLowerCase())) {
        showToast(`"${newPosName}" already exists under ${comp.name}.`, "error");
        return;
    }

    currentPositions.push({
        position: newPosName,
        slots: Math.floor(newPosSlots)
    });

    const totalSlots = currentPositions.reduce((sum, item) => sum + item.slots, 0);

    const { error } = await supabaseClient
        .from("companies")
        .update({
            position_slots: currentPositions,
            available_positions: totalSlots
        })
        .eq("id", companyId);

    if (error) {
        showToast("Failed to add position: " + error.message, "error");
        return;
    }

    showToast(`Added "${newPosName}" (${formatSlotLabel(Math.floor(newPosSlots))}) to ${comp.name}!`, "success");
    await loadCompanySlots();
}

async function removePositionFromCompany(companyId, posIndex) {
    const comp = allCompanies.find(c => c.id === companyId);
    if (!comp) return;

    const currentPositions = readCurrentCardPositions(companyId);
    if (!currentPositions) return;

    if (currentPositions.length <= 1) {
        showToast("At least 1 position must remain for a partner company.", "error");
        return;
    }

    const targetPos = currentPositions[posIndex];
    if (!targetPos) return;

    if (!confirm(`Remove "${targetPos.position}" from ${comp.name}?`)) {
        return;
    }

    currentPositions.splice(posIndex, 1);
    const totalSlots = currentPositions.reduce((sum, item) => sum + item.slots, 0);

    const { error } = await supabaseClient
        .from("companies")
        .update({
            position_slots: currentPositions,
            available_positions: totalSlots
        })
        .eq("id", companyId);

    if (error) {
        showToast("Failed to remove position: " + error.message, "error");
        return;
    }

    showToast(`Removed "${targetPos.position}" from ${comp.name}.`, "success");
    await loadCompanySlots();
}

async function updateCompanyPositionSlots(companyId) {
    const comp = allCompanies.find(c => c.id === companyId);
    if (!comp) return;

    const updatedPositions = readCurrentCardPositions(companyId);
    if (!updatedPositions) return;

    const totalSlots = updatedPositions.reduce((sum, item) => sum + item.slots, 0);

    const { error } = await supabaseClient
        .from("companies")
        .update({
            position_slots: updatedPositions,
            available_positions: totalSlots
        })
        .eq("id", companyId);

    if (error) {
        showToast("Failed to update position slots: " + error.message, "error");
        return;
    }

    showToast(
        totalSlots === 0
            ? `${comp.name} now has 0 total slots (applications locked).`
            : `Saved ${formatSlotLabel(totalSlots)} across positions for ${comp.name}!`,
        "success"
    );
    await loadCompanySlots();
}

async function deleteCompany(companyId, companyName) {
    if (!confirm(`Are you sure you want to delete "${companyName}" from partner companies?`)) {
        return;
    }

    const { error } = await supabaseClient
        .from("companies")
        .delete()
        .eq("id", companyId);

    if (error) {
        showToast("Failed to delete company: " + error.message, "error");
        return;
    }

    showToast(`${companyName} has been deleted.`, "success");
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
