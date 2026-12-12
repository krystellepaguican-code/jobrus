// Replace these two with your actual Supabase Project URL and Anon Key
const SUPABASE_URL = "https://gimpzwfwppnhdjxfpgkc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9TYz63yONQSqWaQ8TmtNfA_WyzZCorw";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function showForm(type) {
    document.getElementById("loginForm").classList.toggle("hidden", type !== "login");
    document.getElementById("registerForm").classList.toggle("hidden", type !== "register");
}

// Register new applicant in Supabase
document.getElementById("registerForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const phone = document.getElementById("regPhone").value.trim();

    const { data: existingUser } = await supabaseClient
        .from("users")
        .select("id")
        .eq("email", email)
        .maybeSingle();

    if (existingUser) {
        alert("This email is already registered!");
        return;
    }

    const { error } = await supabaseClient
        .from("users")
        .insert([{ name, email, password, phone }]);

    if (error) {
        alert("Registration failed: " + error.message);
        return;
    }

    alert("Account created successfully! You can now login.");
    this.reset();
    showForm("login");
});

// Login applicant from Supabase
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
        alert("Incorrect email or password!");
        return;
    }

    localStorage.setItem("jobCurrentUser", user.id);
    this.reset();
    showDashboard();
});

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

    document.getElementById("welcomeName").textContent = user.name;

    document.getElementById("profileInfo").innerHTML = `
        <p><strong>Name:</strong> ${escapeHTML(user.name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(user.phone)}</p>
    `;

    showApplications();
}

async function showApplications() {
    const userId = Number(localStorage.getItem("jobCurrentUser"));
    const container = document.getElementById("myApplications");
    container.innerHTML = "<p>Loading applications...</p>";

    const { data: applications, error } = await supabaseClient
        .from("applications")
        .select("*")
        .eq("user_id", userId)
        .order("id", { ascending: false });

    if (error) {
        container.innerHTML = "<p>Error loading applications.</p>";
        return;
    }

    if (!applications || applications.length === 0) {
        container.innerHTML = "<p>You have not submitted any applications yet.</p>";
        return;
    }

    container.innerHTML = applications.map(app => `
        <div class="application-card">
            <h3>${escapeHTML(app.position)}</h3>
            <p><strong>Company:</strong> ${escapeHTML(app.company)}</p>
            <p><strong>Education:</strong> ${escapeHTML(app.education)}</p>
            <p><strong>Documents:</strong> ${formatDocLink(app.documents)}</p>
            <p><strong>Application Date:</strong> ${escapeHTML(app.date)}</p>
            <p><strong>Status:</strong> <span class="status">${escapeHTML(app.status)}</span></p>
            <p><strong>Staff Message:</strong> ${escapeHTML(app.staff_message || "No message yet.")}</p>
            <p><strong>Interview Schedule:</strong> ${escapeHTML(app.interview || "Not scheduled yet.")}</p>
            ${app.forwarded_date ? `<p><strong>Forwarded to Company Date:</strong> ${escapeHTML(app.forwarded_date)}</p>` : ""}
        </div>
    `).join("");
}

// Submit new job application to Supabase
document.getElementById("applicationForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const userId = Number(localStorage.getItem("jobCurrentUser"));
    const { data: user } = await supabaseClient
        .from("users")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

    if (!user) {
        alert("Please login first.");
        return;
    }

    const newApp = {
        user_id: user.id,
        applicant_name: user.name,
        email: user.email,
        phone: user.phone,
        company: document.getElementById("company").value,
        position: document.getElementById("position").value,
        education: document.getElementById("education").value,
        experience: document.getElementById("experience").value.trim(),
        address: document.getElementById("address").value.trim(),
        documents: document.getElementById("documents").value.trim(),
        date: new Date().toLocaleDateString(),
        status: "Pending",
        staff_message: "",
        interview: "",
        forwarded_date: ""
    };

    const { error } = await supabaseClient
        .from("applications")
        .insert([newApp]);

    if (error) {
        alert("Failed to submit application: " + error.message);
        return;
    }

    alert("Your job application has been submitted!");
    this.reset();
    showApplications();
});

function logout() {
    localStorage.removeItem("jobCurrentUser");
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
    showForm("login");
}

function logoutStaffFromHome() {
    localStorage.removeItem("jobStaffLoggedIn");
    localStorage.removeItem("jobStaffEmail");
    document.getElementById("staffSessionNotice").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
    showForm("login");
}

function formatDocLink(url) {
    if (!url) return "No link provided";
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">View Submitted Files</a>`;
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

// Keep session active on refresh or when returning to Home
if (localStorage.getItem("jobStaffLoggedIn") === "true") {
    document.getElementById("authSection").classList.add("hidden");
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("staffSessionNotice").classList.remove("hidden");
    document.getElementById("activeStaffEmail").textContent =
        localStorage.getItem("jobStaffEmail") || "staff@job-r-us.local";
} else if (localStorage.getItem("jobCurrentUser")) {
    showDashboard();
}
