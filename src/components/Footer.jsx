import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer style={{
            background: 'var(--dark)',
            borderTop: '1px solid rgba(201,137,106,0.15)',
            padding: '36px 48px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
        }}>
            {/* Left */}
            <div>
                <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.3rem', fontWeight: 800,
                    marginBottom: '6px',
                }}>
                    <span>🪷 </span>
                    <span style={{ color: 'var(--rose-light)' }}>Market</span>
                    <span style={{ color: 'var(--gold-light)' }}>Mitra</span>
                    <span style={{ color: '#fff' }}> AI</span>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.84rem' }}>{t.footerTagline}</p>
            </div>

            {/* Right */}
            <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem', marginBottom: '4px' }}>{t.footerCopy}</p>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem' }}>{t.footerPowered}</p>
            </div>
        </footer>
    );
}
