import { useLanguage } from '../context/LanguageContext';

const featureKeys = [
    { icon: '🎤', titleKey: 'feat1Title', descKey: 'feat1Desc' },
    { icon: '🌐', titleKey: 'feat2Title', descKey: 'feat2Desc' },
    { icon: '💰', titleKey: 'feat3Title', descKey: 'feat3Desc' },
    { icon: '⚡', titleKey: 'feat4Title', descKey: 'feat4Desc' },
    { icon: '🪷', titleKey: 'feat5Title', descKey: 'feat5Desc' },
    { icon: '📱', titleKey: 'feat6Title', descKey: 'feat6Desc' },
];

export default function Features() {
    const { t } = useLanguage();

    return (
        <section id="features" style={{
            background: 'linear-gradient(160deg, var(--dark) 0%, var(--purple-deep) 100%)',
            padding: '88px 32px',
        }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                <p className="eyebrow" style={{ color: 'var(--gold-light)' }}>{t.featEyebrow}</p>
                <h2 className="section-title" style={{ color: '#fff' }}>
                    {t.featTitle.split('Need').length > 1 ? (
                        <>
                            {t.featTitle.replace('Need', '')}
                            <span style={{ color: 'var(--rose-light)', fontStyle: 'italic' }}>
                                {t.featTitle.includes('Need') ? 'Need' : ''}
                            </span>
                        </>
                    ) : t.featTitle}
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '22px',
                }} className="features-grid">
                    {featureKeys.map((feat, i) => (
                        <div
                            key={i}
                            className="card-hover"
                            style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(201,137,106,0.18)',
                                borderRadius: '16px',
                                padding: '28px 22px',
                                textAlign: 'left',
                                cursor: 'default',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = 'rgba(201,137,106,0.5)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = 'rgba(201,137,106,0.18)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                            }}
                        >
                            <div style={{
                                width: '44px', height: '44px',
                                background: 'rgba(201,137,106,0.14)',
                                borderRadius: '10px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.4rem',
                                marginBottom: '16px',
                            }}>{feat.icon}</div>
                            <h3 style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '1.08rem', fontWeight: 700, color: '#fff',
                                marginBottom: '8px',
                            }}>{t[feat.titleKey]}</h3>
                            <p style={{ color: 'rgba(245,236,215,0.5)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                {t[feat.descKey]}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
