export default function LuxuryPoster({ poster }) {
    return (
        <div className="pt-wrap pt-luxury"
            style={{
                background: `
          linear-gradient(
            160deg,
            #0A0A1A 0%,
            #0D1B3E 50%,
            #0A0A1A 100%
          )`,
            }}
        >
            {/* Temple pillar border */}
            <div className="pt-border pt-border-temple" />

            {/* Top */}
            <div className="pt-header pt-header-luxury">
                <span className="pt-badge-luxury">
                    ◆ {poster.badge || 'QUALITY PRODUCT'} ◆
                </span>
                <span className="pt-lang-chip pt-lang-luxury">
                    {poster.langLabel}
                </span>
            </div>

            {/* Gold oval frame around product */}
            <div className="pt-oval-frame">
                <div className="pt-image-wrap pt-image-luxury">
                    {poster.image ? (
                        <img
                            src={poster.image}
                            alt={poster.productName}
                            className="pt-product-img"
                        />
                    ) : (
                        <div className="pt-image-placeholder">
                            💎
                        </div>
                    )}
                </div>
            </div>

            {/* Urgency gold pill */}
            {poster.urgencyText && (
                <div
                    className="pt-urgency-pill"
                    style={{
                        background:
                            poster.urgencyColor || '#D4AF37',
                        color: '#0A0A1A'
                    }}
                >
                    {poster.urgencyText}
                </div>
            )}

            {/* Content */}
            <div className="pt-content pt-content-luxury">

                <h2 className="pt-headline pt-headline-luxury">
                    {poster.headline || poster.productName?.toUpperCase() || ''}
                </h2>

                {poster.productName &&
                    poster.productName.toUpperCase() !== (poster.headline || '').toUpperCase() && (
                        <div className="pt-product-name">
                            {poster.productName}
                        </div>
                    )}

                <div className="pt-diamond-divider">
                    ◆ ── ◆ ── ◆
                </div>

                {poster.tagline && (
                    <p className="pt-tagline pt-tagline-luxury">
                        {poster.tagline}
                    </p>
                )}

                {poster.price && (
                    <div className="pt-price-wrap">
                        <span className="pt-price-luxury">
                            {poster.price.toString().includes('₹')
                                ? poster.price
                                : `₹${poster.price}`}
                        </span>
                    </div>
                )}

                {poster.description && (
                    <p className="pt-desc pt-desc-luxury">
                        {poster.description}
                    </p>
                )}

            </div>

            {/* Footer */}
            <div className="pt-footer pt-footer-luxury">
                <div className="pt-gold-line" />
                {poster.cta && (
                    <div className="pt-cta pt-cta-luxury">
                        {poster.cta}
                    </div>
                )}
                {poster.contact && (
                    <div className="pt-contact pt-contact-luxury">
                        {poster.contact}
                    </div>
                )}
            </div>

        </div>
    )
}
