import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const styles = {
    nav: {
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--dark)',
        borderBottom: '1px solid rgba(201,137,106,0.25)',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '68px',
    },
    logo: {
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.55rem',
        fontWeight: 800,
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
    },
    navLinks: {
        display: 'flex',
        gap: '32px',
        listStyle: 'none',
    },
    navLink: {
        color: 'rgba(255,255,255,0.55)',
        textDecoration: 'none',
        fontSize: '0.92rem',
        fontWeight: 500,
        transition: 'color 0.2s',
        cursor: 'pointer',
        background: 'none',
        border: 'none',
        fontFamily: "'DM Sans', sans-serif",
    },
    right: { display: 'flex', alignItems: 'center', gap: '14px' },
    select: {
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(201,137,106,0.3)',
        color: '#fff',
        padding: '7px 12px',
        borderRadius: '8px',
        fontSize: '0.88rem',
        cursor: 'pointer',
        fontFamily: "'DM Sans', sans-serif",
        outline: 'none',
    },
    cta: {
        background: 'linear-gradient(135deg, var(--rose-gold), var(--gold))',
        color: '#fff',
        padding: '9px 22px',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: 600,
        boxShadow: '0 4px 18px rgba(201,137,106,0.3)',
        transition: 'opacity 0.2s, transform 0.2s',
        whiteSpace: 'nowrap',
    },
};

export default function Navbar() {
    const { lang, setLang, t, languages } = useLanguage();
    const [hovered, setHovered] = useState(null);

    return (
        <nav style={styles.nav}>
            {/* Logo */}
            <a href="#" style={styles.logo}>
                <span>🪷 </span>
                <span style={{ color: 'var(--rose-light)' }}>Market</span>
                <span style={{ color: 'var(--gold-light)' }}>Mitra</span>
                <span style={{ color: '#fff' }}> AI</span>
            </a>

            {/* Center links - hidden on mobile via inline media query polyfill */}
            <ul style={styles.navLinks} className="nav-links-desktop">
                {[
                    { id: 'how', label: t.navHow, href: '#how' },
                    { id: 'features', label: t.navFeatures, href: '#features' },
                    { id: 'lang', label: t.navLanguages, href: '#audience' },
                ].map(({ id, label, href }) => (
                    <li key={id}>
                        <a
                            href={href}
                            style={{
                                ...styles.navLink,
                                color: hovered === id ? 'var(--rose-light)' : 'rgba(255,255,255,0.55)',
                            }}
                            onMouseEnter={() => setHovered(id)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Right */}
            <div style={styles.right}>
                <select
                    style={styles.select}
                    value={lang}
                    onChange={e => setLang(e.target.value)}
                >
                    {languages.map(l => (
                        <option key={l.code} value={l.code} style={{ background: '#1a0f2e' }}>
                            {l.label}
                        </option>
                    ))}
                </select>
                <button
                    style={styles.cta}
                    onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
                >
                    {t.getStarted}
                </button>
            </div>
        </nav>
    );
}
