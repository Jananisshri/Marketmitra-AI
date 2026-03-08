import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PosterPreview() {
    const { t } = useLanguage();
    const [caption, setCaption] = useState(
        '✨ Handcrafted Kanjivaram Silk Saree — pure silk, handwoven by skilled artisans. Only ₹2,500. Limited stock! #HandmadeSaree #KanjivaramSilk #BuyLocal #IndianCraft'
    );

    const hashtags = ['#HandmadeSaree', '#KanjivaramSilk', '#BuyLocal', '#IndianCraft'];

    const publishBtns = [
        { label: t.btnWhatsApp, bg: '#25D366', color: '#fff' },
        { label: t.btnFacebook, bg: '#1877F2', color: '#fff' },
        { label: t.btnInstagram, bg: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', color: '#fff' },
        { label: t.btnDownload, bg: 'var(--dark)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' },
    ];

    return (
        <section style={{ background: 'var(--rose-pale)', padding: '88px 32px' }}>
            <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '52px' }}>
                    <p className="eyebrow" style={{ color: 'var(--rose-gold)' }}>{t.previewEyebrow}</p>
                    <h2 className="section-title" style={{ color: 'var(--text)', marginBottom: 0 }}>
                        {t.previewTitle.split('Generated Poster').map((part, i, arr) => (
                            <span key={i}>
                                {part}
                                {i < arr.length - 1 && (
                                    <span style={{ color: 'var(--purple-light)', fontStyle: 'italic' }}>Generated Poster</span>
                                )}
                            </span>
                        ))}
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '40px',
                    alignItems: 'start',
                }} className="preview-grid">
                    {/* ── MOCK POSTER ── */}
                    <div style={{
                        borderRadius: '20px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 60px rgba(45,27,78,0.2)',
                        maxWidth: '360px',
                        margin: '0 auto',
                        width: '100%',
                    }}>
                        {/* Top: purple gradient */}
                        <div style={{
                            background: 'linear-gradient(160deg, var(--purple-deep), var(--purple-mid))',
                            padding: '28px 24px 24px',
                            textAlign: 'center',
                        }}>
                            <div style={{
                                display: 'inline-block',
                                background: 'rgba(201,168,76,0.18)',
                                border: '1px solid rgba(201,168,76,0.35)',
                                color: 'var(--gold)',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                padding: '4px 14px',
                                borderRadius: '50px',
                                marginBottom: '18px',
                            }}>✦ Handmade Craft</div>

                            <div style={{
                                width: '110px', height: '110px',
                                borderRadius: '14px',
                                background: 'rgba(255,255,255,0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '3.5rem',
                                margin: '0 auto 18px',
                                border: '2px solid rgba(255,255,255,0.12)',
                            }}>🥻</div>

                            <h3 style={{
                                fontFamily: "'Playfair Display', serif",
                                color: '#fff', fontSize: '1.55rem', fontWeight: 700,
                                marginBottom: '8px',
                            }}>Kanjivaram Silk Saree</h3>
                            <div style={{
                                fontFamily: "'Playfair Display', serif",
                                color: 'var(--gold-light)', fontSize: '1.4rem', fontWeight: 800,
                            }}>₹2,500 / piece</div>
                        </div>

                        {/* Bottom: white */}
                        <div style={{ background: '#fff', padding: '20px 24px' }}>
                            <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '14px' }}>
                                Pure silk, handwoven by skilled artisans of Tamil Nadu. Each saree is a work of art.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                                {hashtags.map(tag => (
                                    <span key={tag} style={{
                                        background: 'rgba(123,79,191,0.1)',
                                        color: 'var(--purple-mid)',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        padding: '4px 10px',
                                        borderRadius: '50px',
                                        border: '1px solid rgba(123,79,191,0.2)',
                                    }}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── CONTROLS ── */}
                    <div>
                        <h3 style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: '1.75rem', fontWeight: 800,
                            color: 'var(--text)', marginBottom: '14px', lineHeight: 1.25,
                        }}>
                            {t.previewHeadline.split('Generated in Seconds').map((part, i, arr) => (
                                <span key={i}>
                                    {part}
                                    {i < arr.length - 1 && (
                                        <span style={{ color: 'var(--purple-mid)', fontStyle: 'italic' }}>Generated in Seconds</span>
                                    )}
                                </span>
                            ))}
                        </h3>
                        <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '28px' }}>
                            {t.previewDesc}
                        </p>

                        <label style={{
                            display: 'block',
                            fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)',
                            marginBottom: '8px',
                        }}>{t.captionLabel}</label>
                        <textarea
                            value={caption}
                            onChange={e => setCaption(e.target.value)}
                            rows={4}
                            style={{
                                width: '100%',
                                background: '#fff',
                                border: '2px solid rgba(123,79,191,0.25)',
                                borderRadius: '12px',
                                padding: '12px 14px',
                                fontSize: '0.88rem',
                                color: 'var(--text)',
                                resize: 'vertical',
                                lineHeight: 1.6,
                                marginBottom: '22px',
                                outline: 'none',
                                transition: 'border-color 0.2s',
                                fontFamily: "'DM Sans', sans-serif",
                            }}
                            onFocus={e => { e.target.style.borderColor = 'var(--purple-light)'; }}
                            onBlur={e => { e.target.style.borderColor = 'rgba(123,79,191,0.25)'; }}
                        />

                        {/* Publish buttons 2x2 */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            {publishBtns.map((btn, i) => (
                                <button
                                    key={i}
                                    className="card-hover"
                                    style={{
                                        background: btn.bg,
                                        color: btn.color,
                                        border: btn.border || 'none',
                                        borderRadius: '10px',
                                        padding: '13px',
                                        fontSize: '0.9rem',
                                        fontWeight: 600,
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                                >{btn.label}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
