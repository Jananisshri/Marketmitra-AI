import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();
    const [uploadHover, setUploadHover] = useState(false);

    const inputStyle = {
        width: '100%',
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(201,137,106,0.25)',
        borderRadius: '10px',
        padding: '11px 44px 11px 14px',
        color: '#fff',
        fontSize: '0.9rem',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        outline: 'none',
    };

    const labelStyle = {
        display: 'block',
        color: 'rgba(245,236,215,0.7)',
        fontSize: '0.82rem',
        fontWeight: 500,
        marginBottom: '6px',
    };

    const micBtn = {
        position: 'absolute',
        right: '10px',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'none',
        border: 'none',
        color: 'var(--rose-gold)',
        fontSize: '1rem',
        cursor: 'pointer',
        padding: '4px',
    };

    return (
        <section style={{
            background: 'linear-gradient(135deg, #1A0F2E 0%, #2D1B4E 55%, #3D1F3A 100%)',
            minHeight: '88vh',
            padding: '80px 56px',
            display: 'flex',
            alignItems: 'center',
        }}>
            <div style={{
                maxWidth: '1180px',
                margin: '0 auto',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '1.1fr 0.9fr',
                gap: '48px',
                alignItems: 'center',
            }} className="hero-grid">
                {/* ── LEFT ── */}
                <div>
                    <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, lineHeight: 1.12, marginBottom: '22px' }}>
                        <div style={{ fontSize: '3.6rem', color: '#fff' }}>{t.heroH1Line1}</div>
                        <div style={{
                            fontSize: '3.6rem',
                            fontStyle: 'italic',
                            background: 'linear-gradient(90deg, var(--rose-light), var(--gold-light))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>{t.heroH1Line2}</div>
                    </h1>

                    <p style={{
                        color: 'rgba(245,236,215,0.65)',
                        fontSize: '1.05rem',
                        lineHeight: 1.7,
                        maxWidth: '480px',
                        marginBottom: '36px',
                    }}>{t.heroSub}</p>

                    {/* CTAs */}
                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
                        <button style={{
                            background: 'linear-gradient(135deg, var(--rose-gold), var(--gold))',
                            color: '#fff',
                            padding: '14px 28px',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            fontWeight: 600,
                            boxShadow: '0 6px 24px rgba(201,137,106,0.4)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            border: 'none',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(201,137,106,0.5)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(201,137,106,0.4)'; }}
                        >{t.heroCTA1}</button>

                        <button style={{
                            background: 'transparent',
                            color: '#fff',
                            padding: '14px 28px',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            fontWeight: 500,
                            border: '1.5px solid rgba(255,255,255,0.35)',
                            transition: 'border-color 0.2s, background 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.background = 'transparent'; }}
                        >{t.heroCTA2}</button>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'flex', gap: '0' }}>
                        {[
                            { val: t.stat1Val, label: t.stat1Label },
                            { val: t.stat2Val, label: t.stat2Label },
                            { val: t.stat3Val, label: t.stat3Label },
                        ].map((s, i) => (
                            <div key={i} style={{
                                paddingLeft: i === 0 ? 0 : '24px',
                                marginLeft: i === 0 ? 0 : '24px',
                                borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.15)',
                            }}>
                                <div style={{
                                    fontFamily: "'Playfair Display', serif",
                                    fontSize: '1.7rem',
                                    fontWeight: 800,
                                    color: 'var(--gold-light)',
                                }}>{s.val}</div>
                                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', fontWeight: 400 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── RIGHT — Input Card ── */}
                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(201,137,106,0.2)',
                    borderRadius: '22px',
                    backdropFilter: 'blur(16px)',
                    padding: '28px',
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    {/* Glow border */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '22px',
                        padding: '1px',
                        background: 'linear-gradient(135deg, rgba(201,137,106,0.4), transparent, rgba(201,168,76,0.3))',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                        pointerEvents: 'none',
                    }} />

                    {/* Card header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
                        <span style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: '1.05rem',
                            fontWeight: 700,
                            color: 'var(--gold-light)',
                        }}>{t.cardTitle}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                            <span style={{
                                width: '9px', height: '9px',
                                borderRadius: '50%',
                                background: '#22c55e',
                                display: 'inline-block',
                                animation: 'pulse-dot 2s ease-in-out infinite',
                            }} />
                            <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>{t.aiReady}</span>
                        </div>
                    </div>

                    {/* Upload zone */}
                    <div
                        onMouseEnter={() => setUploadHover(true)}
                        onMouseLeave={() => setUploadHover(false)}
                        style={{
                            border: `2px dashed ${uploadHover ? 'var(--rose-light)' : 'rgba(201,137,106,0.45)'}`,
                            borderRadius: '12px',
                            padding: '22px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            marginBottom: '20px',
                            background: uploadHover ? 'rgba(201,137,106,0.08)' : 'transparent',
                            transition: 'all 0.25s',
                        }}
                    >
                        <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>📷</div>
                        <p style={{ color: 'rgba(245,236,215,0.6)', fontSize: '0.88rem' }}>{t.uploadPhoto}</p>
                    </div>

                    {/* Input fields */}
                    {[
                        { label: t.productName, ph: t.productNamePH },
                        { label: t.price, ph: t.pricePH },
                    ].map((f, i) => (
                        <div key={i} style={{ marginBottom: '14px', position: 'relative' }}>
                            <label style={labelStyle}>{f.label}</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    placeholder={f.ph}
                                    style={inputStyle}
                                    onFocus={e => { e.target.style.borderColor = 'var(--rose-gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,137,106,0.15)'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(201,137,106,0.25)'; e.target.style.boxShadow = 'none'; }}
                                />
                                <button style={micBtn}>🎤</button>
                            </div>
                        </div>
                    ))}

                    {/* Description */}
                    <div style={{ marginBottom: '20px', position: 'relative' }}>
                        <label style={labelStyle}>{t.description}</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder={t.descPH}
                                style={inputStyle}
                                onFocus={e => { e.target.style.borderColor = 'var(--rose-gold)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,137,106,0.15)'; }}
                                onBlur={e => { e.target.style.borderColor = 'rgba(201,137,106,0.25)'; e.target.style.boxShadow = 'none'; }}
                            />
                            <button style={micBtn}>🎤</button>
                        </div>
                    </div>

                    {/* Generate button */}
                    <button style={{
                        width: '100%',
                        padding: '14px',
                        background: 'linear-gradient(135deg, var(--purple-mid), var(--rose-gold))',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '1rem',
                        borderRadius: '12px',
                        boxShadow: '0 6px 24px rgba(74,44,122,0.35)',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        border: 'none',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(74,44,122,0.5)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(74,44,122,0.35)'; }}
                    >{t.generateBtn}</button>
                </div>
            </div>
        </section>
    );
}
