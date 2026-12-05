
import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useRef
} from 'react';

import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams
} from 'react-router-dom';

import { api } from './api';
import { QRCodeCanvas } from 'qrcode.react';

const C = createContext(null);
const useAuth = () => useContext(C);


// ==================== SHARED LAYOUT ====================

function Shell({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">

      <header className="topbar">
        <Link to="/" className="brand">
          SafeCard<span>.</span>
        </Link>

        <nav>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/profile">My Health ID</Link>
              <Link to="/qr">My QR</Link>

              {user.role === 'admin' && (
                <Link to="/admin">Admin</Link>
              )}

              <button className="link" onClick={logout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn small">
                Get Started
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="page-content">
        {children}
      </main>

      <footer className="site-footer">
        <div>
          <Link to="/" className="footer-brand">SafeCard.</Link>
          <p>Your essential medical information, accessible when it matters.</p>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} SafeCard. Built for safer emergencies.
        </div>
      </footer>

    </div>
  );
}


// ==================== LANDING PAGE ====================

function Landing() {
  const { user } = useAuth();

  return (
    <Shell>

      <section className="landing-hero">

        <div className="hero-copy">
          <span className="eyebrow">
            ✚ PERSONAL EMERGENCY MEDICAL ID
          </span>

          <h1>
            When every second matters,
            <span> your health information matters.</span>
          </h1>

          <p>
            SafeCard gives you a personal medical QR code.
            In an emergency, people can scan it to access
            your essential medical details and emergency contact.
          </p>

          <div className="hero-actions">
            <Link className="btn" to={user ? '/dashboard' : '/register'}>
              {user ? 'Open my dashboard' : 'Create your SafeCard'} →
            </Link>

            <Link className="btn ghost" to="/login">
              Sign in
            </Link>
          </div>

          <div className="hero-trust">
            <span>✓ Personal medical profile</span>
            <span>✓ Unique QR identity</span>
            <span>✓ Emergency contact access</span>
          </div>
        </div>

        <div className="hero-visual">

          <div className="floating-label label-top">
            <span className="mini-icon">✚</span>
            Emergency ready
          </div>

          <div className="medical-card-preview">

            <div className="preview-top">
              <div className="preview-logo">✚</div>
              <div>
                <strong>SafeCard</strong>
                <small>PERSONAL MEDICAL ID</small>
              </div>
              <span className="preview-status">ACTIVE</span>
            </div>

            <div className="preview-person">
              <div className="preview-avatar">SC</div>
              <div>
                <strong>Your Medical ID</strong>
                <small>Emergency information card</small>
              </div>
            </div>

            <div className="preview-info">
              <div>
                <small>BLOOD GROUP</small>
                <strong>O+</strong>
              </div>
              <div>
                <small>ALLERGIES</small>
                <strong>View profile</strong>
              </div>
            </div>

            <div className="preview-qr-area">
              <div className="preview-qr">
                <div className="qr-pattern">
                  <span>▦</span>
                </div>
              </div>

              <div>
                <strong>Scan for emergency details</strong>
                <small>Your information, one scan away.</small>
              </div>
            </div>

            <div className="preview-bottom">
              <span>✚ Medical identity</span>
              <span>SafeCard</span>
            </div>

          </div>

          <div className="floating-label label-bottom">
            <span>✓</span>
            Emergency contact accessible
          </div>

        </div>
      </section>


      <section className="landing-intro">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2>Preparedness made simple.</h2>
        <p>
          Create your medical identity once. Keep your QR code
          accessible whenever you need it.
        </p>

        <div className="feature-grid">

          <article className="feature-card">
            <div className="feature-icon">01</div>
            <h3>Create your account</h3>
            <p>
              Register and set up your personal SafeCard account.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">02</div>
            <h3>Add health information</h3>
            <p>
              Enter your blood group, allergies, medical conditions
              and emergency contact.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">03</div>
            <h3>Get your QR code</h3>
            <p>
              Download or print your unique emergency QR code.
            </p>
          </article>

        </div>
      </section>


      <section className="landing-cta">
        <div>
          <span className="eyebrow">BE PREPARED</span>
          <h2>Your medical identity deserves to be accessible.</h2>
          <p>Create your SafeCard and keep essential medical details ready.</p>
        </div>

        <Link className="btn light-btn" to={user ? '/dashboard' : '/register'}>
          {user ? 'Go to dashboard' : 'Create my SafeCard'} →
        </Link>
      </section>

    </Shell>
  );
}


// ==================== AUTHENTICATION ====================

function Auth({ mode }) {
  const [f, F] = useState({});
  const [err, E] = useState('');
  const [busy, B] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();

    if (mode === 'register' && f.password !== f.confirm) {
      E('Passwords do not match');
      return;
    }

    B(true);
    E('');

    try {
      const d = await api('/auth/' + mode, {
        method: 'POST',
        body: JSON.stringify(f)
      });

      login(d);
      nav('/dashboard');

    } catch (x) {
      E(x.message);
    } finally {
      B(false);
    }
  }

  return (
    <Shell>

      <section className="auth-layout">

        <div className="auth-side">
          <span className="eyebrow">WELCOME TO SAFECARD</span>

          <h1>
            Your health identity.
            <span> Always within reach.</span>
          </h1>

          <p>
            Keep your essential medical details organized
            and accessible through one personal QR code.
          </p>

          <div className="auth-benefits">
            <div>✚ Personal medical information</div>
            <div>✚ Unique emergency QR code</div>
            <div>✚ Emergency contact details</div>
          </div>
        </div>

        <div className="auth-card">

          <div className="auth-symbol">✚</div>

          <span className="eyebrow">
            {mode === 'login' ? 'YOUR ACCOUNT' : 'GET STARTED'}
          </span>

          <h2>
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h2>

          <p>
            {mode === 'login'
              ? 'Sign in to access your medical identity.'
              : 'Start creating your personal medical ID.'}
          </p>

          <form onSubmit={submit}>

            {mode === 'register' && (
              <label>
                Full name
                <input
                  required
                  placeholder="Enter your full name"
                  value={f.name || ''}
                  onChange={e => F({ ...f, name: e.target.value })}
                />
              </label>
            )}

            <label>
              Email address
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={f.email || ''}
                onChange={e => F({ ...f, email: e.target.value })}
              />
            </label>

            <label>
              Password
              <input
                required
                minLength="8"
                type="password"
                placeholder="Minimum 8 characters"
                value={f.password || ''}
                onChange={e => F({ ...f, password: e.target.value })}
              />
            </label>

            {mode === 'register' && (
              <label>
                Confirm password
                <input
                  required
                  type="password"
                  placeholder="Enter password again"
                  value={f.confirm || ''}
                  onChange={e => F({ ...f, confirm: e.target.value })}
                />
              </label>
            )}

            {err && <p className="error">{err}</p>}

            <button className="btn auth-submit" disabled={busy}>
              {busy
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Sign in to SafeCard →'
                  : 'Create my account →'}
            </button>

          </form>

          <div className="auth-switch">
            {mode === 'login' ? (
              <>
                Don't have an account? <Link to="/register">Register</Link>
              </>
            ) : (
              <>
                Already registered? <Link to="/login">Sign in</Link>
              </>
            )}
          </div>

        </div>

      </section>

    </Shell>
  );
}


// ==================== PROTECTED ROUTE ====================

function Protected({ children, admin = false }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (admin && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}


// ==================== DASHBOARD ====================

function Dashboard() {
  const [d, D] = useState(null);
  const [err, E] = useState('');
  const [loading, L] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    api('/dashboard')
      .then(D)
      .catch(x => E(x.message))
      .finally(() => L(false));
  }, []);

  return (
    <Shell>

      <section className="dashboard-heading">
        <div>
          <span className="eyebrow">PERSONAL HEALTH SPACE</span>
          <h1>Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}.</h1>
          <p>Manage your medical identity and emergency information.</p>
        </div>

        <Link className="btn" to="/profile">
          Edit medical profile →
        </Link>
      </section>

      {err && <p className="error">{err}</p>}

      {loading ? (
        <div className="panel"><p>Loading your dashboard...</p></div>
      ) : d && (
        <>

          <section className="dashboard-stats">

            <div className="dashboard-stat">
              <span className="stat-icon">✚</span>
              <small>Profile completion</small>
              <strong>{d.completion ?? 0}%</strong>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min(100, Math.max(0, Number(d.completion) || 0))}%` }}
                />
              </div>
            </div>

            <div className="dashboard-stat">
              <span className="stat-icon">▦</span>
              <small>Medical identity</small>
              <strong>{d.profile ? 'Created' : 'Pending'}</strong>
              <small>Your personal health profile</small>
            </div>

            <div className="dashboard-stat">
              <span className="stat-icon">♡</span>
              <small>Emergency readiness</small>
              <strong>{d.profile ? 'In progress' : 'Get started'}</strong>
              <small>Keep your information updated</small>
            </div>

          </section>


          <section className="dashboard-section">

            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR TOOLS</span>
                <h2>Manage your SafeCard</h2>
              </div>
            </div>

            <div className="action-grid">

              <Link to="/profile" className="action-card">
                <div className="action-icon">✚</div>
                <h3>Medical profile</h3>
                <p>Update blood group, allergies, medications and other details.</p>
                <span>Manage profile →</span>
              </Link>

              <Link to="/qr" className="action-card">
                <div className="action-icon">▦</div>
                <h3>Emergency QR</h3>
                <p>View, download and print your personal emergency QR code.</p>
                <span>View QR code →</span>
              </Link>

            </div>
          </section>


          <section className="dashboard-note">
            <div className="note-icon">ⓘ</div>
            <div>
              <strong>Keep your medical information up to date.</strong>
              <p>
                Accurate information can help people understand your
                emergency needs. Always verify your details.
              </p>
            </div>
          </section>

        </>
      )}

    </Shell>
  );
}


// ==================== MEDICAL PROFILE ====================

function Profile() {
  const [d, D] = useState({});
  const [msg, M] = useState('');
  const [loading, L] = useState(true);
  const [saving, S] = useState(false);

  useEffect(() => {
    api('/profile')
      .then(x => D(x || {}))
      .catch(x => M(x.message))
      .finally(() => L(false));
  }, []);

  function set(k, v) {
    D(x => ({
      ...x,
      [k]: v
    }));
  }

  async function save(e) {
    e.preventDefault();

    S(true);
    M('');

    try {
      await api('/profile', {
        method: 'PUT',
        body: JSON.stringify(d)
      });

      M('Medical profile saved successfully.');
    } catch (x) {
      M(x.message);
    } finally {
      S(false);
    }
  }

  if (loading) {
    return <Shell><div className="panel"><p>Loading medical profile...</p></div></Shell>;
  }

  const fields = [
    ['allergies', 'Known allergies', 'Example: Penicillin, peanuts'],
    ['conditions', 'Medical conditions', 'Example: Asthma, diabetes'],
    ['medications', 'Current medications', 'Enter your current medications'],
    ['additional_notes', 'Additional medical notes', 'Any other important emergency information']
  ];

  return (
    <Shell>

      <section className="page-heading">
        <span className="eyebrow">YOUR PERSONAL HEALTH RECORD</span>
        <h1>Medical profile</h1>
        <p>
          Add accurate information so your essential medical
          details are available during an emergency.
        </p>
      </section>

      <form className="profile-form" onSubmit={save}>

        <section className="form-section">
          <div className="form-section-heading">
            <span className="section-icon">01</span>
            <div>
              <h2>Personal information</h2>
              <p>Basic details about you.</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Date of birth
              <input
                type="date"
                value={d.date_of_birth?.slice(0, 10) || ''}
                onChange={e => set('date_of_birth', e.target.value)}
              />
            </label>

            <label>
              Blood group
              <select
                value={d.blood_group || ''}
                onChange={e => set('blood_group', e.target.value)}
              >
                <option value="">Select blood group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(x => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </label>
          </div>
        </section>


        <section className="form-section">
          <div className="form-section-heading">
            <span className="section-icon">02</span>
            <div>
              <h2>Medical information</h2>
              <p>Important health information for emergency situations.</p>
            </div>
          </div>

          <div className="form-grid">

            {fields.map(([k, label, placeholder]) => (
              <label className="full-field" key={k}>
                {label}
                <textarea
                  value={d[k] || ''}
                  placeholder={placeholder}
                  onChange={e => set(k, e.target.value)}
                />
              </label>
            ))}

          </div>
        </section>


        <section className="form-section">
          <div className="form-section-heading">
            <span className="section-icon">03</span>
            <div>
              <h2>Emergency contact</h2>
              <p>Someone who can be contacted when needed.</p>
            </div>
          </div>

          <div className="form-grid">

            <label>
              Contact person's name
              <input
                value={d.contact_name || ''}
                placeholder="Enter contact name"
                onChange={e => set('contact_name', e.target.value)}
              />
            </label>

            <label>
              Contact phone number
              <input
                type="tel"
                value={d.contact_phone || ''}
                placeholder="Enter phone number"
                onChange={e => set('contact_phone', e.target.value)}
              />
            </label>

          </div>
        </section>


        <div className="form-submit-area">

          <div>
            {msg && (
              <p className={msg.includes('successfully') ? 'success-message' : 'error'}>
                {msg}
              </p>
            )}
          </div>

          <button className="btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save medical profile →'}
          </button>

        </div>

      </form>

    </Shell>
  );
}


// ==================== QR CODE ====================

function QR() {
  const [d, D] = useState(null);
  const [msg, M] = useState('');
  const [loading, L] = useState(true);
  const [busy, B] = useState(false);

  const qrRef = useRef(null);

  async function load() {
    try {
      D(await api('/profile'));
      M('');
    } catch (x) {
      M(x.message);
    } finally {
      L(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const url = d?.public_id
    ? window.location.origin + '/emergency/' + d.public_id
    : '';

  async function toggleAccess() {
    B(true);

    try {
      await api('/qr/revoke', { method: 'POST' });
      await load();
    } catch (x) {
      M(x.message);
    } finally {
      B(false);
    }
  }

  function downloadQR() {
    const canvas = qrRef.current?.querySelector('canvas');

    if (!canvas) return;

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'SafeCard-Emergency-QR.png';
    a.click();
  }

  if (loading) {
    return <Shell><div className="panel"><p>Loading QR code...</p></div></Shell>;
  }

  return (
    <Shell>

      <section className="page-heading">
        <span className="eyebrow">YOUR DIGITAL MEDICAL ID</span>
        <h1>Emergency QR card</h1>
        <p>
          Your unique QR code connects people to your public emergency profile.
        </p>
      </section>

      {msg && <p className="error">{msg}</p>}

      {!d?.public_id ? (

        <div className="empty-state">
          <div className="empty-icon">▦</div>
          <h2>Your QR card is not ready yet.</h2>
          <p>Complete your medical profile to access your personal QR code.</p>
          <Link className="btn" to="/profile">Create medical profile →</Link>
        </div>

      ) : (

        <section className="qr-layout">

          <div className="qr-main-card">

            <div className="qr-card-header">
              <div>
                <span className="eyebrow">PERSONAL EMERGENCY ID</span>
                <h2>SafeCard</h2>
              </div>

              <span className={d.public_enabled ? 'status-active' : 'status-disabled'}>
                {d.public_enabled ? '● ACTIVE' : '● DISABLED'}
              </span>
            </div>

            <div className="qr-display" ref={qrRef}>
              {d.public_enabled ? (
                <QRCodeCanvas
                  value={url}
                  size={240}
                  level="H"
                  includeMargin
                />
              ) : (
                <div className="qr-disabled">
                  QR access is currently disabled.
                </div>
              )}
            </div>

            <h3>Scan for emergency information</h3>
            <p>
              Keep this QR code accessible on your phone or print it
              and attach it to your medical ID card.
            </p>

            {d.public_enabled && (
              <div className="qr-url">
                <span>{url}</span>
                <button
                  type="button"
                  className="btn small ghost"
                  onClick={() => navigator.clipboard.writeText(url)}
                >
                  Copy link
                </button>
              </div>
            )}

            {d.public_enabled && (
              <div className="qr-actions">
                <button className="btn" onClick={downloadQR}>
                  ↓ Download QR
                </button>

                <button className="btn ghost" onClick={() => window.print()}>
                  Print card
                </button>
              </div>
            )}

          </div>


          <aside className="qr-side">

            <div className="qr-info-card">
              <div className="action-icon">✚</div>
              <h3>How to use your QR</h3>
              <p>
                Keep your QR code somewhere accessible.
                Anyone who scans it can view the permitted emergency details.
              </p>
            </div>

            <div className="qr-info-card">
              <div className="action-icon">⌕</div>
              <h3>Preview public profile</h3>
              <p>Check what someone sees when they scan your QR code.</p>

              {d.public_enabled && (
                <Link className="text-link" to={'/emergency/' + d.public_id}>
                  Preview emergency page →
                </Link>
              )}
            </div>

            <div className="qr-control-card">
              <h3>Public access control</h3>

              <p>
                {d.public_enabled
                  ? 'Your public emergency profile is currently accessible.'
                  : 'Your public emergency profile is currently disabled.'}
              </p>

              <button
                className={d.public_enabled ? 'btn danger-btn' : 'btn'}
                onClick={toggleAccess}
                disabled={busy}
              >
                {busy
                  ? 'Updating...'
                  : d.public_enabled
                    ? 'Revoke public access'
                    : 'Restore public access'}
              </button>
            </div>

          </aside>

        </section>
      )}

    </Shell>
  );
}


// ==================== PUBLIC EMERGENCY PAGE ====================

function Emergency() {
  const { id } = useParams();

  const [d, D] = useState(null);
  const [err, E] = useState('');
  const [loading, L] = useState(true);

  useEffect(() => {
    api('/public/' + id)
      .then(D)
      .catch(x => E(x.message))
      .finally(() => L(false));
  }, [id]);

  return (
    <Shell>

      <section className="emergency-page">

        <div className="emergency-heading">
          <div className="emergency-logo">✚</div>
          <span className="eyebrow">SAFECARD EMERGENCY ACCESS</span>
          <h1>Emergency medical profile</h1>
          <p>Essential medical information for emergency assistance.</p>
        </div>

        {loading ? (
          <div className="panel"><p>Loading emergency information...</p></div>
        ) : err ? (
          <div className="empty-state">
            <div className="empty-icon">!</div>
            <h2>Profile unavailable</h2>
            <p>{err}</p>
            <p>This QR code may have been disabled or may be invalid.</p>
          </div>
        ) : d && (

          <div className="emergency-card">

            <div className="emergency-person">
              <div className="emergency-avatar">✚</div>
              <div>
                <span className="eyebrow">MEDICAL IDENTITY</span>
                <h2>{d.name}</h2>
                <p>Emergency information card</p>
              </div>
            </div>

            <div className="emergency-alert">
              <strong>Important medical information</strong>
              <p>
                Please use the details below to inform appropriate
                emergency personnel and contact the listed person.
              </p>
            </div>

            <div className="emergency-details">

              <div className="emergency-detail highlight-detail">
                <small>Blood group</small>
                <strong>{d.blood_group || 'Not provided'}</strong>
              </div>

              <div className="emergency-detail">
                <small>Date of birth</small>
                <strong>{d.date_of_birth || 'Not provided'}</strong>
              </div>

              <div className="emergency-detail">
                <small>Known allergies</small>
                <strong>{d.allergies || 'Not provided'}</strong>
              </div>

              <div className="emergency-detail">
                <small>Medical conditions</small>
                <strong>{d.conditions || 'Not provided'}</strong>
              </div>

              <div className="emergency-detail">
                <small>Current medications</small>
                <strong>{d.medications || 'Not provided'}</strong>
              </div>

              <div className="emergency-detail">
                <small>Additional notes</small>
                <strong>{d.additional_notes || 'Not provided'}</strong>
              </div>

            </div>

            <div className="emergency-contact">
              <span className="eyebrow">EMERGENCY CONTACT</span>

              <h3>{d.contact_name || 'Contact not provided'}</h3>

              {d.contact_phone ? (
                <>
                  <p>{d.contact_phone}</p>
                  <a className="btn" href={'tel:' + d.contact_phone}>
                    ☎ Call emergency contact
                  </a>
                </>
              ) : (
                <p>Phone number not provided.</p>
              )}

            </div>

            <div className="emergency-disclaimer">
              This profile provides emergency information only.
              It does not replace professional medical assessment.
            </div>

          </div>

        )}

      </section>

    </Shell>
  );
}


// ==================== ADMIN DASHBOARD ====================

function Admin() {
  const [d, D] = useState(null);
  const [users, U] = useState([]);
  const [err, E] = useState('');
  const [loading, L] = useState(true);

  async function load() {
    try {
      D(await api('/admin/overview'));
      U(await api('/admin/users'));
      E('');
    } catch (x) {
      E(x.message);
    } finally {
      L(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleUser(u) {
    try {
      await api('/admin/users/' + u.id, {
        method: 'PATCH',
        body: JSON.stringify({
          active: !u.active
        })
      });

      await load();

    } catch (x) {
      E(x.message);
    }
  }

  return (
    <Shell>

      <section className="page-heading">
        <span className="eyebrow">SYSTEM MANAGEMENT</span>
        <h1>Admin dashboard</h1>
        <p>Manage SafeCard users and monitor the platform.</p>
      </section>

      {err && <p className="error">{err}</p>}

      {loading ? (
        <div className="panel"><p>Loading admin dashboard...</p></div>
      ) : (
        <>

          {d && (
            <div className="dashboard-stats">
              {Object.entries(d).map(([k, v]) => (
                <div className="dashboard-stat" key={k}>
                  <small>{k.replace(/_/g, ' ')}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          )}

          <section className="admin-users">

            <div className="section-heading">
              <div>
                <span className="eyebrow">USER MANAGEMENT</span>
                <h2>Registered users</h2>
              </div>

              <span className="pill">{users.length} users</span>
            </div>

            {users.length === 0 ? (
              <div className="empty-state">
                <h3>No users found</h3>
                <p>Registered users will appear here.</p>
              </div>
            ) : (

              <div className="user-list">

                {users.map(u => (
                  <div className="user-row" key={u.id}>

                    <div className="user-avatar">
                      {(u.name || 'U').charAt(0).toUpperCase()}
                    </div>

                    <div className="user-details">
                      <strong>{u.name}</strong>
                      <small>{u.email}</small>
                    </div>

                    <span className={u.active ? 'status-active' : 'status-disabled'}>
                      {u.active ? 'Active' : 'Inactive'}
                    </span>

                    <button
                      className="btn small ghost"
                      onClick={() => toggleUser(u)}
                    >
                      {u.active ? 'Deactivate' : 'Activate'}
                    </button>

                  </div>
                ))}

              </div>

            )}

          </section>

        </>
      )}

    </Shell>
  );
}


// ==================== MAIN APP ====================

export default function App() {
  const [user, U] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });

  function login(d) {
    localStorage.setItem('token', d.token);
    localStorage.setItem('user', JSON.stringify(d.user));
    U(d.user);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    U(null);
  }

  return (
    <C.Provider value={{ user, login, logout }}>

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Auth mode="login" />} />

        <Route path="/register" element={<Auth mode="register" />} />

        <Route
          path="/dashboard"
          element={<Protected><Dashboard /></Protected>}
        />

        <Route
          path="/profile"
          element={<Protected><Profile /></Protected>}
        />

        <Route
          path="/qr"
          element={<Protected><QR /></Protected>}
        />

        <Route
          path="/admin"
          element={<Protected admin><Admin /></Protected>}
        />

        <Route
          path="/emergency/:id"
          element={<Emergency />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </C.Provider>
  );
}
