"""
Admin dashboard for the couple — private messages & RSVP viewer.
Access at: http://localhost:3000/admin
Default password: layla-karim-2026  (change in ADMIN_PASSWORD below)
"""

import json
import os
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory, render_template_string, redirect, url_for, session

from flask_cors import CORS

app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)
app.secret_key = "wedding-secret-key-2026-change-in-production"

ADMIN_PASSWORD = "layla-karim-2026"   # ← change this!

BASE_DIR       = os.path.dirname(os.path.abspath(__file__))
DATA_DIR       = os.path.join(BASE_DIR, "data")
GUESTBOOK_FILE = os.path.join(DATA_DIR, "guestbook.json")
RSVP_FILE      = os.path.join(DATA_DIR, "rsvp.json")

os.makedirs(DATA_DIR, exist_ok=True)
for fp in (GUESTBOOK_FILE, RSVP_FILE):
    if not os.path.exists(fp):
        with open(fp, "w", encoding="utf-8") as f:
            json.dump([], f)


# ── Helpers ────────────────────────────────────────────────────────────────
def read_json(filepath):
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

def write_json(filepath, data):
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def fmt_date(iso_str):
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        return dt.strftime("%d %b %Y · %H:%M")
    except Exception:
        return iso_str


# ── Static / Index ─────────────────────────────────────────────────────────
@app.route("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


# ── RSVP ──────────────────────────────────────────────────────────────────
@app.route("/api/rsvp", methods=["POST"])
def rsvp():
    data      = request.get_json(silent=True) or {}
    name      = (data.get("name")      or "").strip()
    attending = (data.get("attending") or "").strip()
    if not name or not attending:
        return jsonify({"success": False, "error": "Name and attendance are required."}), 400

    entry = {
        "id":           int(datetime.utcnow().timestamp() * 1000),
        "name":         name,
        "phone":        (data.get("phone") or "").strip(),
        "attending":    attending,
        "companions":   int(data.get("companions") or 0),
        "dietary":      (data.get("dietary") or "").strip(),
        "submitted_at": datetime.utcnow().isoformat() + "Z",
    }
    entries = read_json(RSVP_FILE)
    entries.append(entry)
    write_json(RSVP_FILE, entries)
    print(f"[RSVP] {name} — {attending}, companions: {entry['companions']}")

    if attending == "yes":
        msg = "تم تأكيد حضورك بنجاح! نتطلع للاحتفال معك. 🌹" if request.headers.get("Accept-Language", "").startswith("ar") else "Your RSVP has been received! We look forward to celebrating with you. 🌹"
    else:
        msg = "شكراً على إعلامنا. نتمنى أن نراك قريباً! 💌" if request.headers.get("Accept-Language", "").startswith("ar") else "Thank you for letting us know. We'll miss you and hope to see you soon! 💌"
    return jsonify({"success": True, "message": msg})


# ── GUESTBOOK ─────────────────────────────────────────────────────────────
@app.route("/api/guestbook", methods=["POST"])
def guestbook():
    data    = request.get_json(silent=True) or {}
    name    = (data.get("name")    or "").strip()
    message = (data.get("message") or "").strip()
    if not name or not message:
        return jsonify({"success": False, "error": "Name and message are required."}), 400

    entry = {
        "id":           int(datetime.utcnow().timestamp() * 1000),
        "name":         name,
        "message":      message,
        "submitted_at": datetime.utcnow().isoformat() + "Z",
    }
    entries = read_json(GUESTBOOK_FILE)
    entries.append(entry)
    write_json(GUESTBOOK_FILE, entries)
    print(f"[Guestbook] From: {name}")
    return jsonify({"success": True, "message": "تم إرسال رسالتك بنجاح وبشكل خاص إلى العروسَين 💌. Your message was privately delivered to the couple 💌"})


# ══════════════════════════════════════════════════════════════════════════
#  ADMIN DASHBOARD
# ══════════════════════════════════════════════════════════════════════════
ADMIN_HTML = """
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Admin Dashboard · Layla & Karim</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;1,400&family=Raleway:wght@300;400;600&family=Amiri:wght@400;700&display=swap" rel="stylesheet"/>
  <style>
    :root {
      --bg: #0f0a0c;  --surface: #1a1014;  --card: #221418;
      --rose: #B76E79;  --rose-lt: #D4A5AA;  --gold: #C8A97E;
      --gold-lt: #E8D5B0;  --text: #f0e8e0;  --muted: #9a8880;
      --border: rgba(183,110,121,0.2);  --success: rgba(183,110,121,0.12);
      --radius: 16px; --transition: 0.3s ease;
    }
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    body { background: var(--bg); color: var(--text); font-family: 'Raleway', sans-serif;
           min-height: 100vh; line-height: 1.7; }

    /* ── TOP BAR ── */
    .topbar { background: var(--surface); border-bottom: 1px solid var(--border);
              padding: 16px 40px; display:flex; align-items:center; justify-content:space-between; }
    .topbar-logo { font-family:'Cormorant Garamond',serif; font-size:1.5rem; font-style:italic; color: var(--rose-lt); }
    .topbar-sub  { font-size:0.72rem; letter-spacing:0.2em; text-transform:uppercase; color:var(--muted); }
    .btn-logout  { padding:8px 20px; border:1px solid var(--border); border-radius:100px;
                   color:var(--muted); background:transparent; cursor:pointer; font-size:0.78rem;
                   font-family:'Raleway',sans-serif; letter-spacing:0.15em; transition:var(--transition); }
    .btn-logout:hover { border-color:var(--rose); color:var(--rose); }

    /* ── LAYOUT ── */
    .container { max-width:1200px; margin:0 auto; padding:40px 24px; }

    /* ── STATS ROW ── */
    .stats { display:grid; grid-template-columns:repeat(4, 1fr); gap:16px; margin-bottom:40px; }
    .stat-card { background:var(--card); border:1px solid var(--border); border-radius:var(--radius);
                 padding:24px; text-align:center; transition:var(--transition); }
    .stat-card:hover { border-color:var(--rose); transform:translateY(-2px); }
    .stat-num  { font-family:'Cormorant Garamond',serif; font-size:3rem; color:var(--gold); line-height:1; }
    .stat-lbl  { font-size:0.72rem; letter-spacing:0.2em; text-transform:uppercase; color:var(--muted); margin-top:6px; }

    /* ── TABS ── */
    .tabs { display:flex; gap:4px; margin-bottom:28px; background:var(--surface);
            padding:4px; border-radius:12px; width:fit-content; }
    .tab  { padding:10px 28px; border-radius:9px; border:none; cursor:pointer;
            font-family:'Raleway',sans-serif; font-size:0.82rem; font-weight:600;
            letter-spacing:0.1em; text-transform:uppercase; transition:var(--transition);
            background:transparent; color:var(--muted); }
    .tab.active { background:var(--rose); color:#fff; box-shadow:0 4px 16px rgba(183,110,121,0.35); }
    .tab-panel  { display:none; }
    .tab-panel.active { display:block; }

    /* ── CARDS ── */
    .card-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(340px,1fr)); gap:20px; }
    .msg-card  { background:var(--card); border:1px solid var(--border); border-radius:var(--radius);
                 padding:28px; transition:var(--transition); animation: fadeUp 0.4s ease both; }
    .msg-card:hover { border-color:var(--rose); box-shadow:0 8px 32px rgba(183,110,121,0.12); }
    @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }

    .card-sender { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
    .avatar { width:42px; height:42px; border-radius:50%; background:linear-gradient(135deg,var(--rose),var(--gold));
              display:flex; align-items:center; justify-content:center; font-size:1rem; color:#fff;
              font-family:'Cormorant Garamond',serif; font-weight:700; flex-shrink:0; }
    .sender-name { font-family:'Cormorant Garamond',serif; font-size:1.2rem; color:var(--rose-lt); }
    .sender-date { font-size:0.72rem; color:var(--muted); }
    .msg-body { font-size:0.92rem; color:var(--text); line-height:1.8; font-style:italic;
                border-left:2px solid var(--rose); padding-left:16px; }
    [dir="rtl"] .msg-body { border-left:none; border-right:2px solid var(--rose); padding-left:0; padding-right:16px; }

    /* ── RSVP TABLE ── */
    .rsvp-table { width:100%; border-collapse:collapse; font-size:0.88rem; }
    .rsvp-table th { text-align:left; padding:12px 16px; font-size:0.68rem; letter-spacing:0.2em;
                     text-transform:uppercase; color:var(--muted); border-bottom:1px solid var(--border); }
    .rsvp-table td { padding:14px 16px; border-bottom:1px solid rgba(255,255,255,0.04); vertical-align:top; }
    .rsvp-table tr:hover td { background:rgba(183,110,121,0.05); }
    .badge { display:inline-block; padding:3px 12px; border-radius:100px; font-size:0.72rem; font-weight:600; }
    .badge-yes { background:rgba(100,200,120,0.15); color:#7dcea0; border:1px solid rgba(100,200,120,0.3); }
    .badge-no  { background:rgba(200,100,100,0.15); color:#e8a0a0; border:1px solid rgba(200,100,100,0.3); }

    /* ── EMPTY STATE ── */
    .empty { text-align:center; padding:80px 24px; color:var(--muted); }
    .empty-icon { font-size:3rem; margin-bottom:16px; opacity:0.4; }
    .empty p { font-family:'Cormorant Garamond',serif; font-size:1.3rem; font-style:italic; }

    /* ── SECTION TITLE ── */
    .section-hdr { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
    .section-ttl { font-family:'Cormorant Garamond',serif; font-size:1.6rem; color:var(--gold); font-style:italic; }
    .count-badge { font-size:0.72rem; letter-spacing:0.15em; text-transform:uppercase;
                   color:var(--rose); font-family:'Raleway',sans-serif; font-weight:600; }

    /* ── SEARCH ── */
    .search-box { display:flex; gap:12px; margin-bottom:24px; }
    .search-input { flex:1; padding:12px 18px; border:1px solid var(--border); border-radius:10px;
                    background:var(--surface); color:var(--text); font-family:'Raleway',sans-serif;
                    font-size:0.9rem; outline:none; transition:var(--transition); }
    .search-input::placeholder { color:var(--muted); }
    .search-input:focus { border-color:var(--rose); }

    /* ── LOGIN ── */
    .login-wrap { min-height:100vh; display:flex; align-items:center; justify-content:center;
                  background: radial-gradient(ellipse at 60% 40%, rgba(183,110,121,0.08) 0%, transparent 70%), var(--bg); }
    .login-card { background:var(--card); border:1px solid var(--border); border-radius:20px;
                  padding:56px 48px; width:100%; max-width:440px; text-align:center; }
    .login-title { font-family:'Cormorant Garamond',serif; font-size:2.2rem; font-style:italic;
                   color:var(--rose-lt); margin-bottom:6px; }
    .login-sub   { font-size:0.8rem; color:var(--muted); letter-spacing:0.15em; text-transform:uppercase; margin-bottom:40px; }
    .login-input { width:100%; padding:14px 18px; border:1px solid var(--border); border-radius:10px;
                   background:var(--surface); color:var(--text); font-family:'Raleway',sans-serif;
                   font-size:0.95rem; outline:none; transition:var(--transition); text-align:center;
                   letter-spacing:0.1em; margin-bottom:16px; }
    .login-input:focus { border-color:var(--rose); }
    .login-btn   { width:100%; padding:16px; border:none; border-radius:100px; cursor:pointer;
                   background:linear-gradient(135deg,var(--rose),var(--gold)); color:#fff;
                   font-family:'Raleway',sans-serif; font-size:0.82rem; font-weight:600;
                   letter-spacing:0.25em; text-transform:uppercase; transition:var(--transition); }
    .login-btn:hover { opacity:0.9; transform:translateY(-1px); box-shadow:0 8px 24px rgba(183,110,121,0.4); }
    .login-err { color:#e8a0a0; font-size:0.85rem; margin-top:10px; display:none; }
    .login-err.show { display:block; }

    @media(max-width:768px){
      .stats { grid-template-columns:1fr 1fr; }
      .card-grid { grid-template-columns:1fr; }
      .topbar { padding:14px 20px; }
      .container { padding:24px 16px; }
      .login-card { padding:40px 24px; }
    }
  </style>
</head>
<body>

{% if not logged_in %}
<!-- ──────── LOGIN ──────── -->
<div class="login-wrap">
  <div class="login-card">
    <div style="font-size:2.5rem;margin-bottom:16px;">🌹</div>
    <h1 class="login-title">Layla & Karim</h1>
    <p class="login-sub">Private Admin Dashboard</p>
    <form method="POST" action="/admin">
      <input class="login-input" type="password" name="password" placeholder="Enter password…" autocomplete="current-password" autofocus/>
      <button class="login-btn" type="submit">Enter Dashboard ✦</button>
      {% if error %}
      <p class="login-err show">{{ error }}</p>
      {% endif %}
    </form>
    <p style="margin-top:24px;font-size:0.75rem;color:var(--muted);">Accessible only to the couple · Private & Secure</p>
  </div>
</div>

{% else %}
<!-- ──────── DASHBOARD ──────── -->
<div class="topbar">
  <div>
    <div class="topbar-logo">Layla & Karim — Admin</div>
    <div class="topbar-sub">Private Messages & Guest Management</div>
  </div>
  <form method="POST" action="/admin/logout" style="display:inline">
    <button class="btn-logout" type="submit">Logout</button>
  </form>
</div>

<div class="container">

  <!-- Stats -->
  <div class="stats">
    <div class="stat-card">
      <div class="stat-num">{{ rsvp_yes }}</div>
      <div class="stat-lbl">Attending ✓</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">{{ rsvp_no }}</div>
      <div class="stat-lbl">Can't Make It</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">{{ total_companions }}</div>
      <div class="stat-lbl">Total Companions</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">{{ gb_count }}</div>
      <div class="stat-lbl">Love Messages 💌</div>
    </div>
  </div>

  <!-- Tabs -->
  <div class="tabs">
    <button class="tab active" onclick="switchTab('guestbook', this)">💌 Guestbook Messages</button>
    <button class="tab"       onclick="switchTab('rsvp', this)">✅ RSVP Responses</button>
  </div>

  <!-- Guestbook Panel -->
  <div class="tab-panel active" id="panel-guestbook">
    <div class="section-hdr">
      <div class="section-ttl">Messages from your guests</div>
      <div class="count-badge">{{ gb_count }} messages</div>
    </div>
    <div class="search-box">
      <input class="search-input" type="text" id="gb-search" placeholder="Search messages…" oninput="filterCards('gb-search','msg-card')"/>
    </div>
    {% if guestbook %}
    <div class="card-grid" id="gb-cards">
      {% for msg in guestbook | reverse %}
      <div class="msg-card" data-search="{{ msg.name | lower }} {{ msg.message | lower }}">
        <div class="card-sender">
          <div class="avatar">{{ msg.name[0] | upper }}</div>
          <div>
            <div class="sender-name">{{ msg.name }}</div>
            <div class="sender-date">{{ msg.submitted_at | fmt }}</div>
          </div>
        </div>
        <div class="msg-body">{{ msg.message }}</div>
      </div>
      {% endfor %}
    </div>
    {% else %}
    <div class="empty">
      <div class="empty-icon">💌</div>
      <p>No messages yet — check back soon!</p>
    </div>
    {% endif %}
  </div>

  <!-- RSVP Panel -->
  <div class="tab-panel" id="panel-rsvp">
    <div class="section-hdr">
      <div class="section-ttl">Guest attendance</div>
      <div class="count-badge">{{ rsvp_total }} responses</div>
    </div>
    <div class="search-box">
      <input class="search-input" type="text" id="rsvp-search" placeholder="Search guests…" oninput="filterRows('rsvp-search','rsvp-row')"/>
    </div>
    {% if rsvp %}
    <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;">
      <table class="rsvp-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Attending</th>
            <th>Companions</th>
            <th>Phone</th>
            <th>Dietary</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {% for r in rsvp | reverse %}
          <tr class="rsvp-row" data-search="{{ r.name | lower }} {{ r.phone | lower }}">
            <td style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:var(--rose-lt);">{{ r.name }}</td>
            <td>
              {% if r.attending == 'yes' %}
              <span class="badge badge-yes">✓ Attending</span>
              {% else %}
              <span class="badge badge-no">✗ Declined</span>
              {% endif %}
            </td>
            <td style="color:var(--gold);font-weight:600;">+{{ r.companions }}</td>
            <td style="color:var(--muted);">{{ r.phone or '—' }}</td>
            <td style="color:var(--muted);font-size:0.82rem;">{{ r.dietary or '—' }}</td>
            <td style="color:var(--muted);font-size:0.78rem;">{{ r.submitted_at | fmt }}</td>
          </tr>
          {% endfor %}
        </tbody>
      </table>
    </div>
    {% else %}
    <div class="empty">
      <div class="empty-icon">✅</div>
      <p>No RSVPs yet — check back soon!</p>
    </div>
    {% endif %}
  </div>

</div><!-- /container -->

<script>
function switchTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('panel-' + name).classList.add('active');
}

function filterCards(inputId, cardClass) {
  const q = document.getElementById(inputId).value.toLowerCase();
  document.querySelectorAll('.' + cardClass).forEach(card => {
    card.style.display = card.dataset.search.includes(q) ? '' : 'none';
  });
}

function filterRows(inputId, rowClass) {
  const q = document.getElementById(inputId).value.toLowerCase();
  document.querySelectorAll('.' + rowClass).forEach(row => {
    row.style.display = row.dataset.search.includes(q) ? '' : 'none';
  });
}
</script>
{% endif %}
</body>
</html>
"""

# Jinja custom filter
from jinja2 import Environment
def fmt_filter(value):
    return fmt_date(value)

from flask import render_template_string
import jinja2

@app.route("/admin", methods=["GET", "POST"])
def admin():
    error = None
    if request.method == "POST":
        pwd = request.form.get("password", "")
        if pwd == ADMIN_PASSWORD:
            session["admin"] = True
            return redirect("/admin")
        else:
            error = "Incorrect password. Please try again."

    logged_in = session.get("admin", False)

    guestbook_entries = read_json(GUESTBOOK_FILE)
    rsvp_entries      = read_json(RSVP_FILE)

    rsvp_yes        = sum(1 for r in rsvp_entries if r.get("attending") == "yes")
    rsvp_no         = sum(1 for r in rsvp_entries if r.get("attending") == "no")
    total_companions = sum(r.get("companions", 0) for r in rsvp_entries if r.get("attending") == "yes")

    env = jinja2.Environment()
    env.filters["fmt"] = fmt_filter
    tmpl = env.from_string(ADMIN_HTML)

    html = tmpl.render(
        logged_in=logged_in,
        error=error,
        guestbook=guestbook_entries,
        gb_count=len(guestbook_entries),
        rsvp=rsvp_entries,
        rsvp_total=len(rsvp_entries),
        rsvp_yes=rsvp_yes,
        rsvp_no=rsvp_no,
        total_companions=total_companions,
    )
    return html


@app.route("/admin/logout", methods=["POST"])
def admin_logout():
    session.pop("admin", None)
    return redirect("/admin")


# ── Raw JSON endpoints (kept for compatibility) ────────────────────────────
@app.route("/api/admin/rsvp",      methods=["GET"])
def api_admin_rsvp():
    if not session.get("admin"):
        return jsonify({"error": "Unauthorized"}), 401
    return jsonify(read_json(RSVP_FILE))

@app.route("/api/admin/guestbook", methods=["GET"])
def api_admin_guestbook():
    if not session.get("admin"):
        return jsonify({"error": "Unauthorized"}), 401
    return jsonify(read_json(GUESTBOOK_FILE))


# ── START ──────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("\n🌹  Wedding Invitation Server — Python/Flask")
    print("    Site:          http://localhost:3000")
    print("    Admin panel:   http://localhost:3000/admin")
    print(f"    Admin password: {ADMIN_PASSWORD}\n")
    app.run(host="0.0.0.0", port=3000, debug=True)
