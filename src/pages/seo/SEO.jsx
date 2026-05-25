import { useState } from 'react';
import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import { Globe, Monitor, Tv, Film, Tag, Users2, Building2, Settings2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './SEO.css';

const seoNav = [
  { label: 'GENERAL',          items: [{ label: 'General',  path: 'general',  icon: Globe }] },
  { label: 'CONTENT TYPES',    items: [
    { label: 'Homepage', path: 'homepage', icon: Monitor },
    { label: 'Anime',    path: 'anime',    icon: Tv },
    { label: 'Episodes', path: 'episodes', icon: Film },
  ]},
  { label: 'CATEGORIES & TAGS', items: [
    { label: 'Genres',    path: 'genres',    icon: Tag },
    { label: 'Studios',   path: 'studios',   icon: Users2 },
    { label: 'Producers', path: 'producers', icon: Building2 },
  ]},
  { label: 'ADVANCED', items: [{ label: 'Advanced', path: 'advanced', icon: Settings2 }] },
];

function SEOGeneral({ seoSettings, setSeoSettings }) {
  const g = seoSettings.general;
  const separators = ['|', '-', '–', '·', '»', '«', '~'];
  return (
    <div className="seo-content">
      <h2 className="seo-page-title">General SEO Settings</h2>
      <p className="seo-page-sub">These settings apply site-wide and affect how your site appears in search results.</p>

      <div className="seo-section">
        <h3 className="seo-section-title">Title separator</h3>
        <p className="seo-section-sub">This character appears between components of the page title, e.g. "Naruto | AnimeKai".</p>
        <div className="separator-row">
          {separators.map(s => (
            <button
              key={s}
              className={`sep-btn ${g.titleSeparator === s ? 'active' : ''}`}
              onClick={() => setSeoSettings(prev => ({ ...prev, general: { ...prev.general, titleSeparator: s } }))}
            >{s}</button>
          ))}
        </div>
      </div>

      <div className="seo-section">
        <label className="seo-label">Site name override</label>
        <p className="seo-section-sub">Overrides the site name used in SEO titles. Leave blank to use from General Settings.</p>
        <input
          value={g.siteNameOverride}
          onChange={e => setSeoSettings(prev => ({ ...prev, general: { ...prev.general, siteNameOverride: e.target.value } }))}
          className="seo-input"
          placeholder="AnimeKai"
        />
      </div>

      <div className="seo-section">
        <h3 className="seo-section-title">Site Identity</h3>
        <p className="seo-section-sub">Upload your site logo and favicon. These appear in the browser tab, header, and footer.</p>

        <div className="seo-subsection">
          <label className="seo-label">Site Logo</label>
          <p className="seo-section-sub">Displayed in the site header and footer. Recommended: transparent PNG or SVG, at least 200px wide.</p>
          <div className="identity-box">
            <span className="logo-preview">Anime<strong>KAI</strong></span>
            <button className="remove-link">Remove</button>
          </div>
          <div className="upload-row">
            <button className="seo-btn-ghost"><span>↑</span> Upload file</button>
            <button className="seo-btn-ghost"><span>🔗</span> Import URL</button>
          </div>
        </div>

        <div className="seo-subsection">
          <label className="seo-label">Site Icon / Favicon</label>
          <p className="seo-section-sub">Displayed in browser tabs and bookmarks. Recommended: square PNG, 512×512px.</p>
          <div className="identity-box">
            <div className="favicon-preview">K</div>
            <button className="remove-link">Remove</button>
          </div>
          <div className="upload-row">
            <button className="seo-btn-ghost"><span>↑</span> Upload file</button>
            <button className="seo-btn-ghost"><span>🔗</span> Import URL</button>
          </div>
        </div>
      </div>

      <div className="seo-section">
        <h3 className="seo-section-title">Site Connections</h3>
        <p className="seo-section-sub">Connect your site to search engine webmaster tools for better indexing insights.</p>

        {[
          { label: 'Google Search Console', key: 'googleSearchConsole', placeholder: 'abc123xyz...' },
          { label: 'Bing Webmaster Tools',  key: 'bingWebmasterTools',  placeholder: 'abc123xyz...' },
          { label: 'Yandex Webmaster',      key: 'yandexWebmaster',     placeholder: 'abc123xyz...' },
        ].map(f => (
          <div key={f.key} className="seo-field">
            <label className="seo-label">{f.label}</label>
            <p className="seo-section-sub">Paste the content attribute of the meta verification tag.</p>
            <input
              value={g[f.key] || ''}
              onChange={e => setSeoSettings(prev => ({ ...prev, general: { ...prev.general, [f.key]: e.target.value } }))}
              className="seo-input"
              placeholder={f.placeholder}
            />
          </div>
        ))}
      </div>

      <button className="save-changes-btn">💾 Save Changes</button>
    </div>
  );
}

function SEOContentPage({ title, seoSettings, setSeoSettings, pageKey }) {
  const data = seoSettings[pageKey] || {};
  const update = (key, val) => setSeoSettings(prev => ({ ...prev, [pageKey]: { ...prev[pageKey], [key]: val } }));
  return (
    <div className="seo-content">
      <h2 className="seo-page-title">{title}</h2>
      <p className="seo-page-sub">Determine how this page should look in search results and on social media.</p>

      <div className="seo-section">
        <label className="seo-label">SEO title</label>
        <div className="token-row">
          <span className="token">{`{{site}}`}</span>
          <span className="token">{`{{sep}}`}</span>
        </div>
        <input value={data.seoTitle || ''} onChange={e => update('seoTitle', e.target.value)} className="seo-input" />
      </div>

      <div className="seo-section">
        <label className="seo-label">Meta description</label>
        <div className="token-row"><span className="token">{`{{site}}`}</span></div>
        <textarea value={data.metaDescription || ''} onChange={e => update('metaDescription', e.target.value)} className="seo-textarea" rows={4} />
      </div>

      <div className="seo-section social-section">
        <div className="social-header">
          <span>ℹ</span>
          <strong>Social Media Appearance</strong>
        </div>
        <p className="seo-section-sub">Social title and description default to the SEO title and description above. Set overrides below if you want different text for social sharing.</p>
      </div>

      <div className="seo-section">
        <label className="seo-label">Social title (override)</label>
        <input value={data.socialTitle || ''} onChange={e => update('socialTitle', e.target.value)} className="seo-input" />
      </div>

      <div className="seo-section">
        <label className="seo-label">Social description (override)</label>
        <textarea value={data.socialDescription || ''} onChange={e => update('socialDescription', e.target.value)} className="seo-textarea" rows={4} />
      </div>

      <button className="save-changes-btn">💾 Save Changes</button>
    </div>
  );
}

function SEOAdvanced({ seoSettings, setSeoSettings }) {
  return (
    <div className="seo-content">
      <h2 className="seo-page-title">Advanced SEO</h2>
      <p className="seo-page-sub">Advanced settings for sitemaps, robots.txt, and structured data.</p>
      <div className="seo-section">
        <label className="seo-label">Robots.txt content</label>
        <textarea className="seo-textarea" rows={8} defaultValue={`User-agent: *\nAllow: /\nSitemap: https://animekai.com/sitemap.xml`} />
      </div>
      <button className="save-changes-btn">💾 Save Changes</button>
    </div>
  );
}

export default function SEO() {
  const { seoSettings, setSeoSettings } = useApp();

  return (
    <div className="seo-page">
      {/* Left sub-nav */}
      <div className="seo-subnav">
        {seoNav.map(group => (
          <div key={group.label} className="seo-nav-group">
            <div className="seo-nav-group-label">{group.label}</div>
            {group.items.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={`/seo/${path}`}
                className={({ isActive }) => `seo-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={14} /> {label}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="seo-main">
        <Routes>
          <Route index element={<Navigate to="general" replace />} />
          <Route path="general"   element={<SEOGeneral seoSettings={seoSettings} setSeoSettings={setSeoSettings} />} />
          <Route path="homepage"  element={<SEOContentPage title="Homepage"  seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="homepage" />} />
          <Route path="anime"     element={<SEOContentPage title="Anime"     seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="anime" />} />
          <Route path="episodes"  element={<SEOContentPage title="Episodes"  seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="episodes" />} />
          <Route path="genres"    element={<SEOContentPage title="Genres"    seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="genres" />} />
          <Route path="studios"   element={<SEOContentPage title="Studios"   seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="studios" />} />
          <Route path="producers" element={<SEOContentPage title="Producers" seoSettings={seoSettings} setSeoSettings={setSeoSettings} pageKey="producers" />} />
          <Route path="advanced"  element={<SEOAdvanced seoSettings={seoSettings} setSeoSettings={setSeoSettings} />} />
        </Routes>
      </div>
    </div>
  );
}
