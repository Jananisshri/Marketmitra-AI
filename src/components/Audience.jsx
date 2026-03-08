import { useLanguage } from '../context/LanguageContext';

const cards = [
    { icon: '🥻', key: 'aud1' },
    { icon: '🏺', key: 'aud2' },
    { icon: '🌶️', key: 'aud3' },
    { icon: '💍', key: 'aud4' },
];

export default function Audience() {
    const { t } = useLanguage();

    return (
        <section id="audience" style={{ background: '#fff', padding: '88px 32px' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                <p className="eyebrow" style={{ color: 'var(--rose-gold)' }}>{t.audEyebrow}</p>
                <h2 className="section-title" style={{ color: 'var(--text)' }}>
                    {t.audTitle.split("India's Sellers").map((part, i, arr) => (
                        <span key={i}>
                            {part}
                            {i < arr.length - 1 && (
                                <span style={{ color: 'var(--rose-gold)', fontStyle: 'italic' }}>India's Sellers</span>
                            )}
                        </span>
                    ))}
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '20px',
                }} className="audience-grid">
                    {cards.map((card) => (
                        <div
                            key={card.key}
                            className="card-hover"
                            style={{
                                background: 'var(--cream)',
                                border: '1.5px solid rgba(45,27,78,0.1)',
                                borderRadius: '18px',
                                padding: '32px 20px',
                                textAlign: 'center',
                                cursor: 'default',
                                transition: 'border-color 0.25s, transform 0.25s, box-shadow 0.25s',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = 'var(--purple-light)';
                                e.currentTarget.style.boxShadow = '0 10px 32px rgba(123,79,191,0.15)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = 'rgba(45,27,78,0.1)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{ fontSize: '2.8rem', marginBottom: '14px' }}>{card.icon}</div>
                            <h3 style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '1rem', fontWeight: 700,
                                color: 'var(--text)', lineHeight: 1.35,
                            }}>{t[card.key]}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
