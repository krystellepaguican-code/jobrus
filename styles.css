:root {
    --primary: #1e40af;
    --primary-dark: #1e3a8a;
    --primary-light: #eff6ff;
    --navy: #0f172a;
    --bg: #f1f5f9;
    --surface: #ffffff;
    --text: #0f172a;
    --muted: #64748b;
    --border: #e2e8f0;
    --success: #059669;
    --danger: #dc2626;
    --warning: #d97706;
    --teal: #0d9488;
    --purple: #7c3aed;
    --radius: 14px;
    --shadow: 0 6px 24px rgba(15, 23, 42, 0.06);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.hidden {
    display: none !important;
}

/* ==================== NAVBAR ==================== */
.navbar {
    background: rgba(15, 23, 42, 0.96);
    backdrop-filter: blur(10px);
    color: white;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    position: sticky;
    top: 0;
    z-index: 60;
}

.nav-inner {
    width: 92%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 13px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

.brand {
    display: flex;
    align-items: center;
    gap: 11px;
    text-decoration: none;
    color: white;
}

.brand-badge {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 16px;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);
}

.brand-title {
    display: block;
    font-weight: 800;
    font-size: 18px;
    letter-spacing: 0.3px;
}

.brand-tag {
    display: block;
    font-size: 11px;
    color: #94a3b8;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
}

.nav-link {
    background: transparent;
    border: none;
    color: #cbd5e1;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    padding: 8px 14px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
}

.nav-link:hover {
    background: rgba(255, 255, 255, 0.08);
    color: white;
}

.nav-link.active {
    background: rgba(59, 130, 246, 0.22);
    color: #93c5fd;
}

.nav-right {
    display: flex;
    align-items: center;
    gap: 10px;
}

.nav-ghost-btn {
    color: #e2e8f0;
    text-decoration: none;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    transition: all 0.2s;
}

.nav-ghost-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
}

/* ==================== NOTIFICATION BELL & PANEL ==================== */
.notif-btn {
    position: relative;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: white;
    font-family: inherit;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 13px;
    border-radius: 8px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 0.2s;
}

.notif-btn:hover {
    background: rgba(255, 255, 255, 0.18);
}

.notif-badge {
    background: #ef4444;
    color: white;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 6px;
    border-radius: 999px;
    line-height: 1;
}

.notif-panel {
    position: fixed;
    top: 68px;
    right: 4%;
    width: 380px;
    max-width: 92vw;
    background: white;
    border: 1px solid var(--border);
    border-radius: 14px;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
    z-index: 80;
    overflow: hidden;
}

.notif-panel-header {
    padding: 15px 18px;
    background: #f8fafc;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.notif-panel-header h4 {
    font-size: 15px;
    font-weight: 800;
    color: var(--navy);
}

.notif-panel-header p {
    font-size: 12px;
    color: var(--muted);
}

.btn-text {
    background: none;
    border: none;
    color: var(--primary);
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
}

.btn-text:hover {
    text-decoration: underline;
}

.notif-list {
    max-height: 360px;
    overflow-y: auto;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.notif-item {
    padding: 12px 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: #ffffff;
    font-size: 13px;
}

.notif-item.unread {
    background: #eff6ff;
    border-color: #bfdbfe;
    border-left: 4px solid var(--primary);
}

.notif-item-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.notif-time {
    font-size: 11px;
    color: var(--muted);
}

/* ==================== HERO & QUOTE SECTION ==================== */
.hero {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 58%, #1d4ed8 100%);
    color: white;
    padding: 48px 0 60px;
}

.hero-grid {
    width: 92%;
    max-width: 1240px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.15fr 0.95fr;
    gap: 34px;
    align-items: center;
}

.hero-inner {
    width: 90%;
    max-width: 780px;
    margin: 0 auto;
}

.center-text {
    text-align: center;
}

.hero-eyebrow {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.1px;
    background: rgba(255, 255, 255, 0.13);
    padding: 5px 13px;
    border-radius: 999px;
    margin-bottom: 14px;
    color: #bfdbfe;
}

.hero h1 {
    font-size: 34px;
    font-weight: 800;
    line-height: 1.22;
    margin-bottom: 12px;
}

.hero p {
    color: #cbd5e1;
    font-size: 15px;
    margin-bottom: 22px;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 24px;
}

.quote-box {
    background: rgba(15, 23, 42, 0.48);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-left: 4px solid #60a5fa;
    border-radius: 12px;
    padding: 16px 18px;
}

.quote-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.quote-tag {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.7px;
    color: #93c5fd;
}

.quote-next-btn {
    background: rgba(255, 255, 255, 0.12);
    border: none;
    color: white;
    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    cursor: pointer;
}

.quote-next-btn:hover {
    background: rgba(255, 255, 255, 0.22);
}

.quote-box blockquote {
    font-size: 14px;
    font-style: italic;
    color: #f8fafc;
    margin-bottom: 6px;
}

.quote-box cite {
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    color: #93c5fd;
}

.hero-image-card {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.32);
}

.hero-image-card img {
    width: 100%;
    height: 360px;
    object-fit: cover;
    display: block;
}

.hero-float-card {
    position: absolute;
    bottom: 14px;
    left: 14px;
    right: 14px;
    background: rgba(15, 23, 42, 0.88);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 12px;
    padding: 12px 15px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.float-icon {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #10b981;
    color: white;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.hero-float-card strong {
    display: block;
    font-size: 13px;
    color: white;
}

.hero-float-card span {
    display: block;
    font-size: 12px;
    color: #cbd5e1;
}

/* ==================== MAIN CONTAINER & CARDS ==================== */
.container {
    width: 92%;
    max-width: 1240px;
    margin: -24px auto 48px;
    flex: 1;
}

.card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
    box-shadow: var(--shadow);
    margin-bottom: 24px;
}

/* ==================== PUBLIC PARTNER COMPANIES DIRECTORY ==================== */
.section-block {
    background: white;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 26px;
    box-shadow: var(--shadow);
    margin-bottom: 28px;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px;
    margin-bottom: 22px;
    flex-wrap: wrap;
}

.center-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.section-eyebrow {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.9px;
    color: var(--primary);
    margin-bottom: 4px;
}

.section-header h2 {
    font-size: 22px;
    font-weight: 800;
    color: var(--navy);
}

.section-header p {
    font-size: 14px;
    color: var(--muted);
}

.companies-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
}

.company-card {
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s, box-shadow 0.2s;
}

.company-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.09);
}

.company-card-img-wrap {
    position: relative;
    height: 155px;
    background: #e2e8f0;
}

.company-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.slot-pill {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 11px;
    font-weight: 800;
    padding: 5px 10px;
    border-radius: 999px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.16);
}

.slot-pill.open { background: #10b981; color: white; }
.slot-pill.low { background: #f59e0b; color: white; }
.slot-pill.full { background: #dc2626; color: white; }

.company-card-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.company-card-body h3 {
    font-size: 17px;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 3px;
}

.company-industry {
    font-size: 12px;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 4px;
}

.company-location {
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 10px;
}

.company-desc {
    font-size: 13px;
    color: #475569;
    margin-bottom: 14px;
    flex: 1;
}

.company-card-footer {
    padding-top: 12px;
    border-top: 1px solid var(--border);
}

/* ==================== AUTH & PASSWORD STRENGTH ==================== */
.auth-wrapper {
    max-width: 530px;
    margin: 0 auto;
}

.auth-header {
    text-align: center;
    margin-bottom: 20px;
}

.auth-header h2 {
    font-size: 22px;
    font-weight: 800;
    margin-top: 8px;
}

.auth-header p {
    font-size: 14px;
    color: var(--muted);
}

.tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: #f1f5f9;
    padding: 4px;
    border-radius: 10px;
    margin-bottom: 20px;
}

.tab-btn {
    border: none;
    background: transparent;
    padding: 10px;
    border-radius: 8px;
    font-family: inherit;
    font-weight: 700;
    font-size: 14px;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.2s;
}

.tab-btn.active {
    background: white;
    color: var(--primary);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.form-stack {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.form-group label {
    display: block;
    font-size: 13px;
    font-weight: 700;
    color: #334155;
    margin-bottom: 6px;
}

input, select, textarea {
    width: 100%;
    padding: 11px 13px;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    font-family: inherit;
    font-size: 14px;
    color: var(--text);
    background: #ffffff;
    transition: border-color 0.2s, box-shadow 0.2s;
}

input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.12);
}

textarea {
    min-height: 92px;
    resize: vertical;
}

.short-textarea {
    min-height: 68px;
}

.hint {
    display: block;
    font-size: 12px;
    color: var(--muted);
    margin-top: 5px;
}

.password-wrap {
    position: relative;
    display: flex;
    align-items: center;
}

.password-wrap input {
    padding-right: 64px;
}

.toggle-pass {
    position: absolute;
    right: 10px;
    background: #f1f5f9;
    border: none;
    color: #475569;
    font-size: 12px;
    font-weight: 700;
    padding: 5px 9px;
    border-radius: 6px;
    cursor: pointer;
}

/* Password Strength Meter */
.strength-box {
    margin-top: 10px;
    padding: 12px 14px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 10px;
}

.strength-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    margin-bottom: 7px;
}

.strength-track {
    width: 100%;
    height: 7px;
    background: #e2e8f0;
    border-radius: 999px;
    overflow: hidden;
    margin-bottom: 10px;
}

.strength-fill {
    height: 100%;
    width: 10%;
    background: #dc2626;
    transition: width 0.25s ease, background-color 0.25s ease;
}

.strength-weak { color: #dc2626; }
.strength-fair { color: #d97706; }
.strength-good { color: #0284c7; }
.strength-strong { color: #059669; }

.strength-rules {
    list-style: none;
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: #64748b;
}

.strength-rules li.met {
    color: #059669;
    font-weight: 600;
}

.auth-footer {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid var(--border);
    text-align: center;
    font-size: 13px;
    color: var(--muted);
}

.auth-footer a {
    color: var(--primary);
    font-weight: 700;
    text-decoration: none;
    margin-left: 4px;
}

.auth-footer a:hover {
    text-decoration: underline;
}

/* ==================== BUTTONS ==================== */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 11px 18px;
    border-radius: 9px;
    border: none;
    font-family: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.2s;
}

.btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}

.btn-primary { background: var(--primary); color: white; }
.btn-primary:hover:not(:disabled) { background: var(--primary-dark); }

.btn-secondary { background: #f1f5f9; color: var(--navy); border: 1px solid #cbd5e1; }
.btn-secondary:hover:not(:disabled) { background: #e2e8f0; }

.btn-light { background: white; color: var(--navy); }
.btn-light:hover { background: #f1f5f9; }

.btn-outline-light {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.32);
}
.btn-outline-light:hover { background: rgba(255, 255, 255, 0.2); }

.btn-danger { background: var(--danger); color: white; }
.btn-danger:hover { background: #b91c1c; }

.btn-block { width: 100%; padding: 12px; }

.btn-group {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
}

/* ==================== DASHBOARD & COMPANY PREVIEW ==================== */
.session-content, .welcome-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
}

.welcome-bar h2, .session-content h2 {
    font-size: 21px;
    font-weight: 800;
    margin: 6px 0 2px;
}

.welcome-bar p, .session-content p {
    font-size: 14px;
    color: var(--muted);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 22px;
}

.stat-card {
    background: white;
    border: 1px solid var(--border);
    border-top: 4px solid var(--primary);
    border-radius: var(--radius);
    padding: 18px 20px;
    box-shadow: var(--shadow);
}

.stat-card.stat-amber { border-top-color: var(--warning); }
.stat-card.stat-green { border-top-color: var(--success); }
.stat-card.stat-teal { border-top-color: var(--teal); }

.stat-label {
    font-size: 12px;
    font-weight: 700;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.4px;
}

.stat-card h3 {
    font-size: 28px;
    font-weight: 800;
    color: var(--navy);
    margin-top: 4px;
}

.dashboard-grid {
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    gap: 22px;
    align-items: start;
}

.card-title-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
    flex-wrap: wrap;
}

.card-title-row h3 {
    font-size: 18px;
    font-weight: 800;
    color: var(--navy);
}

.subtext {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 16px;
}

.compact-select {
    width: auto;
    min-width: 165px;
    padding: 8px 12px;
    font-size: 13px;
    font-weight: 600;
}

.profile-list {
    display: grid;
    gap: 10px;
}

.profile-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 14px;
}

.profile-item span {
    color: var(--muted);
    font-weight: 600;
}

/* Selected Company Preview Box in Apply Form */
.company-preview-card {
    border: 1px solid #bfdbfe;
    background: #f8fafc;
    border-radius: 12px;
    overflow: hidden;
}

.preview-img {
    width: 100%;
    height: 150px;
    object-fit: cover;
    display: block;
}

.preview-body {
    padding: 14px;
    font-size: 13px;
}

.preview-body h4 {
    font-size: 16px;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 4px;
}

.preview-status-alert {
    margin-top: 10px;
    padding: 10px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 700;
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #fecaca;
}

/* Badges */
.badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
}

.badge-primary { background: #dbeafe; color: #1e40af; }
.badge-info { background: #e0f2fe; color: #0369a1; }
.badge-success { background: #d1fae5; color: #065f46; }
.badge-warning { background: #fef3c7; color: #92400e; }
.badge-danger { background: #fee2e2; color: #991b1b; }

/* Application Progress Cards */
.applications-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.application-card {
    border: 1px solid var(--border);
    border-left: 5px solid var(--primary);
    border-radius: 12px;
    padding: 18px;
    background: #ffffff;
}

.app-card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 10px;
    flex-wrap: wrap;
}

.app-card-top h4 {
    font-size: 17px;
    font-weight: 800;
    color: var(--navy);
}

.app-company {
    font-size: 13px;
    font-weight: 700;
    color: var(--primary);
}

.status-pill {
    font-size: 12px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 999px;
}

.status-pending { background: #fef3c7; color: #92400e; }
.status-review { background: #dbeafe; color: #1e40af; }
.status-approved { background: #d1fae5; color: #065f46; }
.status-forwarded { background: #ccfbf1; color: #115e59; }
.status-interview { background: #ede9fe; color: #5b21b6; }
.status-rejected { background: #fee2e2; color: #991b1b; }

.progress-steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin: 14px 0;
}

.step-bar {
    background: #e2e8f0;
    border-radius: 6px;
    padding: 6px 8px;
    font-size: 11px;
    font-weight: 700;
    color: #64748b;
    text-align: center;
}

.step-bar.done { background: #dbeafe; color: #1e40af; }
.step-bar.success { background: #d1fae5; color: #065f46; }
.step-bar.rejected { background: #fee2e2; color: #991b1b; }

.app-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    font-size: 13px;
    color: #334155;
    margin: 10px 0;
}

.doc-link {
    color: var(--primary);
    font-weight: 700;
    text-decoration: none;
}

.doc-link:hover {
    text-decoration: underline;
}

.staff-note-box {
    margin-top: 12px;
    padding: 12px 14px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 13px;
}

.interview-banner {
    margin-top: 10px;
    padding: 10px 14px;
    background: #f5f3ff;
    border: 1px solid #ddd6fe;
    color: #5b21b6;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
}

.empty-state {
    text-align: center;
    padding: 36px 16px;
    background: #f8fafc;
    border: 1px dashed #cbd5e1;
    border-radius: 10px;
    color: var(--muted);
    font-size: 14px;
}

/* ==================== ABOUT JOB R US VIEW ==================== */
.about-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    margin-bottom: 24px;
}

.about-card {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.about-img {
    width: 100%;
    height: 195px;
    object-fit: cover;
    display: block;
}

.about-card-body {
    padding: 22px;
    flex: 1;
}

.about-card-body h3 {
    font-size: 19px;
    font-weight: 800;
    margin: 10px 0 8px;
    color: var(--navy);
}

.about-card-body p {
    font-size: 14px;
    color: #475569;
}

.steps-three-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.workflow-box {
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
    text-align: center;
}

.step-num {
    width: 36px;
    height: 36px;
    margin: 0 auto 12px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
}

.workflow-box h4 {
    font-size: 16px;
    font-weight: 800;
    margin-bottom: 6px;
}

.workflow-box p {
    font-size: 13px;
    color: var(--muted);
}

.credits-card {
    text-align: center;
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-top: 5px solid var(--primary);
    padding: 32px 26px;
}

.credits-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: var(--primary);
    background: #dbeafe;
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 12px;
}

.credits-card h3 {
    font-size: 15px;
    font-weight: 700;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
}

.dev-name {
    font-size: 26px;
    font-weight: 800;
    color: var(--navy);
    margin: 6px 0 2px;
}

.dev-course {
    font-size: 15px;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 18px;
}

.inspiration-box {
    max-width: 720px;
    margin: 0 auto 22px;
    padding: 18px 22px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 12px;
    font-size: 14px;
    color: #1e3a8a;
}

.inspiration-box strong {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* ==================== TOAST & FOOTER ==================== */
.toast-container {
    position: fixed;
    bottom: 22px;
    right: 22px;
    z-index: 999;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.toast {
    background: var(--navy);
    color: white;
    padding: 13px 18px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 600;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    border-left: 4px solid #3b82f6;
    animation: slideIn 0.25s ease;
    max-width: 340px;
}

.toast.success { border-left-color: #10b981; }
.toast.error { border-left-color: #ef4444; }

@keyframes slideIn {
    from { transform: translateY(14px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

footer {
    background: var(--navy);
    color: #94a3b8;
    text-align: center;
    padding: 20px;
    font-size: 13px;
    margin-top: auto;
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 1024px) {
    .companies-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .hero-grid, .dashboard-grid, .about-grid, .steps-three-grid {
        grid-template-columns: 1fr;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 640px) {
    .companies-grid, .form-row, .app-meta, .stats-grid {
        grid-template-columns: 1fr;
    }

    .hero h1 {
        font-size: 25px;
    }

    .hero-image-card img {
        height: 240px;
    }

    .notif-text {
        display: none;
    }
}
