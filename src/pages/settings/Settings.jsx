import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import { Globe, Monitor, Search, Shield, Code2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Toggle from '../../components/ui/Toggle';
import './Settings.css';

const settingsNav = [
  { label: 'SITE',     items: [
    { label: 'General',    path: 'general',  icon: Globe },
    { label: 'Content',    path: 'content',  icon: Monitor },
    { label: 'SEO & Meta', path: 'seo-meta', icon: Search },
  ]},
  { label: 'SECURITY', items: [{ label: 'Security', path: 'security', icon: Shield }] },
  { label: 'ADVANCED', items: [{ label: 'Scripts',  path: 'scripts',  icon: Code2 }] },
];

function SettingsGeneral({ siteSettings, setSiteSettings }) {
  const g = siteSettings.general;
  const update = (key, val) => setSiteSettings(prev => ({ ...prev, general: { ...prev.general, [key]: val } }));
  return (
    <div className="settings-content">
      <h2 className="settings-title">General Settings</h2>
      <p className="settings-sub">Basic site configuration — name, tagline, contact details, and maintenance mode.</p>

      <Field label="Site Name">
        <input value={g.siteName} onChange={e => update('siteName', e.target.value)} className="settings-input" />
      </Field>
      <Field label="Tagline">
        <input value={g.tagline} onChange={e => update('tagline', e.target.value)} className="settings-input" />
      </Field>
      <Field label="Site Description">
        <textarea value={g.siteDescription} onChange={e => update('siteDescription', e.target.value)} className="settings-textarea" rows={4} />
      </Field>
      <Field label="Contact Email">
        <input value={g.contactEmail} onChange={e => update('contactEmail', e.target.value)} className="settings-input" type="email" placeholder="admin@example.com" />
      </Field>

      <div className="settings-field">
        <label className="field-label">Maintenance Mode</label>
        <Toggle
          checked={g.maintenanceMode}
          onChange={v => update('maintenanceMode', v)}
          label={g.maintenanceMode ? 'Enabled' : 'Disabled'}
        />
      </div>

      <SaveBtn />
    </div>
  );
}

function SettingsContent({ siteSettings, setSiteSettings }) {
  const c = siteSettings.content;
  const update = (key, val) => setSiteSettings(prev => ({ ...prev, content: { ...prev.content, [key]: val } }));
  return (
    <div className="settings-content">
      <h2 className="settings-title">Content Settings</h2>
      <p className="settings-sub">Control how content is displayed and which features are available to users.</p>

      <Field label="Default Language">
        <select value={c.defaultLanguage} onChange={e => update('defaultLanguage', e.target.value)} className="settings-input settings-select">
          <option value="sub">sub</option>
          <option value="dub">dub</option>
        </select>
      </Field>

      <Field label="Episodes Per Page">
        <input value={c.episodesPerPage} onChange={e => update('episodesPerPage', Number(e.target.value))} className="settings-input" type="number" min={5} max={100} />
      </Field>

      <div className="toggle-fields">
        <div className="toggle-field">
          <Toggle checked={c.commentsEnabled}       onChange={v => update('commentsEnabled', v)}       label="Comments Enabled" />
          <span className="toggle-state">{c.commentsEnabled ? 'Enabled' : 'Disabled'}</span>
        </div>
        <div className="toggle-field">
          <Toggle checked={c.ratingsEnabled}        onChange={v => update('ratingsEnabled', v)}        label="Ratings Enabled" />
          <span className="toggle-state">{c.ratingsEnabled ? 'Enabled' : 'Disabled'}</span>
        </div>
        <div className="toggle-field">
          <Toggle checked={c.allowPublicWatchlists} onChange={v => update('allowPublicWatchlists', v)} label="Allow Public Watchlists" />
          <span className="toggle-state">{c.allowPublicWatchlists ? 'Enabled' : 'Disabled'}</span>
        </div>
      </div>

      <SaveBtn />
    </div>
  );
}

function SettingsSeoMeta({ siteSettings, setSiteSettings }) {
  return (
    <div className="settings-content">
      <h2 className="settings-title">SEO & Meta</h2>
      <p className="settings-sub">Configure meta tags and SEO behavior for the site. For detailed SEO settings, visit the <a href="/seo" style={{ color: 'var(--green-light)' }}>SEO page</a>.</p>
      <Field label="Default Meta Title Suffix">
        <input className="settings-input" defaultValue=" | AnimeKai" />
      </Field>
      <Field label="Default Meta Description">
        <textarea className="settings-textarea" rows={3} defaultValue="Watch and download anime in HD for free." />
      </Field>
      <SaveBtn />
    </div>
  );
}

function SettingsSecurity({ siteSettings, setSiteSettings }) {
  const s = siteSettings.security || {};
  const update = (key, val) => setSiteSettings(prev => ({ ...prev, security: { ...prev.security, [key]: val } }));
  return (
    <div className="settings-content">
      <h2 className="settings-title">Security Settings</h2>
      <p className="settings-sub">Manage registration, email verification, and access control.</p>
      <div className="toggle-fields">
        <div className="toggle-field">
          <Toggle checked={!!s.allowRegistrations} onChange={v => update('allowRegistrations', v)} label="Allow Registrations" />
          <span className="toggle-state">{s.allowRegistrations ? 'Enabled' : 'Disabled'}</span>
        </div>
        <div className="toggle-field">
          <Toggle checked={!!s.requireEmailVerification} onChange={v => update('requireEmailVerification', v)} label="Require Email Verification" />
          <span className="toggle-state">{s.requireEmailVerification ? 'Enabled' : 'Disabled'}</span>
        </div>
      </div>
      <SaveBtn />
    </div>
  );
}

function SettingsScripts({ siteSettings, setSiteSettings }) {
  const s = siteSettings.scripts;
  const update = (key, val) => setSiteSettings(prev => ({ ...prev, scripts: { ...prev.scripts, [key]: val } }));
  return (
    <div className="settings-content">
      <h2 className="settings-title">Header &amp; Footer Scripts</h2>
      <p className="settings-sub">Inject custom scripts, tracking codes, or stylesheets into every frontend page.</p>

      <Field label="Header Scripts">
        <p className="settings-hint">Injected inside &lt;head&gt; on every frontend page. Use for analytics tags, font loaders, or custom meta.</p>
        <textarea value={s.headerScripts} onChange={e => update('headerScripts', e.target.value)} className="settings-textarea mono" rows={8} />
      </Field>

      <Field label="Footer Scripts">
        <p className="settings-hint">Injected before &lt;/body&gt; on every frontend page. Use for chat widgets, tracking pixels, or deferred scripts.</p>
        <textarea value={s.footerScripts} onChange={e => update('footerScripts', e.target.value)} className="settings-textarea mono" rows={8} />
      </Field>

      <SaveBtn />
    </div>
  );
}

const Field = ({ label, children }) => (
  <div className="settings-field">
    <label className="field-label">{label}</label>
    {children}
  </div>
);

const SaveBtn = () => (
  <button className="save-btn">💾 Save Changes</button>
);

export default function Settings() {
  const { siteSettings, setSiteSettings } = useApp();

  return (
    <div className="settings-page">
      {/* Left sub-nav */}
      <div className="settings-subnav">
        {settingsNav.map(group => (
          <div key={group.label} className="settings-nav-group">
            <div className="settings-nav-group-label">{group.label}</div>
            {group.items.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={`/settings/${path}`}
                className={({ isActive }) => `settings-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={14} /> {label}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="settings-main">
        <Routes>
          <Route index element={<Navigate to="general" replace />} />
          <Route path="general"  element={<SettingsGeneral  siteSettings={siteSettings} setSiteSettings={setSiteSettings} />} />
          <Route path="content"  element={<SettingsContent  siteSettings={siteSettings} setSiteSettings={setSiteSettings} />} />
          <Route path="seo-meta" element={<SettingsSeoMeta  siteSettings={siteSettings} setSiteSettings={setSiteSettings} />} />
          <Route path="security" element={<SettingsSecurity siteSettings={siteSettings} setSiteSettings={setSiteSettings} />} />
          <Route path="scripts"  element={<SettingsScripts  siteSettings={siteSettings} setSiteSettings={setSiteSettings} />} />
        </Routes>
      </div>
    </div>
  );
}
