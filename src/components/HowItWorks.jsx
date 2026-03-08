import { useLanguage } from '../context/LanguageContext';

const steps = [
    { num: '1', emoji: '📸', titleKey: 'step1Title', descKey: 'step1Desc' },
    { num: '2', emoji: '🤖', titleKey: 'step2Title', descKey: 'step2Desc' },
    { num: '3', emoji: '📲', titleKey: 'step3Title', descKey: 'step3Desc' },
];

export default function HowItWorks() {
    const { t } = useLanguage();

    return (
        <section id="how" style={{ background: 'var(--cream)', padding: '88px 32px' }}>
            <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
                <p className="eyebrow" style={{ color: 'var(--rose-gold)' }}>{t.howEyebrow}</p>
                <h2 className="section-title" style={{ color: 'var(--text)' }}>
                    {t.howTitle.split('MarketMitra AI').map((part, i, arr) => (
                        <span key={i}>
                            {part}
                            {i < arr.length - 1 && (
                                <span style={{ color: 'var(--purple-light)', fontStyle: 'italic' }}>MarketMitra AI</span>
                            )}
                        </span>
                    ))}
                </h2>

                {/* Connector line */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        top: '38px',
                        left: '16.66%',
                        right: '16.66%',
                        height: '2px',
                        background: 'linear-gradient(90deg, var(--rose-gold), var(--gold), var(--purple-light))',
                        zIndex: 0,
                    }} />

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px', position: 'relative', zIndex: 1 }}>
                        {steps.map((step) => (
                            <div
                                key={step.num}
                                className="card-hover"
                                style={{
                                    background: '#fff',
                                    borderRadius: '18px',
                                    padding: '32px 24px',
                                    boxShadow: '0 4px 24px rgba(45,27,78,0.08)',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(45,27,78,0.16)'; }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(45,27,78,0.08)'; }}
                            >
                                {/* Numbered circle */}
                                <div style={{
                                    width: '52px', height: '52px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--purple-mid), var(--rose-gold))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 18px',
                                    fontFamily: "'Playfair Display', serif",
                                    fontWeight: 800, color: '#fff', fontSize: '1.15rem',
                                }}>{step.num}</div>

                                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{step.emoji}</div>
                                <h3 style={{
                                    fontFamily: "'Playfair Display', serif",
                                    fontSize: '1.18rem', fontWeight: 700, color: 'var(--text)',
                                    marginBottom: '10px',
                                }}>{t[step.titleKey]}</h3>
                                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t[step.descKey]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
