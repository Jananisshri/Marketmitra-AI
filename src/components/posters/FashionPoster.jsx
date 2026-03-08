export default function FashionPoster({ poster }) {
    return (
        <div className="pt-wrap pt-fashion"
            style={{
                background: `
          linear-gradient(
            145deg,
            #4A0010 0%,
            #800020 45%,
            #5C0015 100%
          )`,
            }}
        >
            {/* Mughal floral border */}
            <div className="pt-border pt-border-mughal" />

            {/* Top band */}
            <div className="pt-header pt-header-fashion">
                <div className="pt-buti-strip" />
                <span className="pt-brand-fashion">
                    ✦ {poster.badge || 'QUALITY PRODUCT'} ✦
                </span>
                <span className="pt-lang-chip pt-lang-fashion">
                    {poster.langLabel}
                </span>
            </div>

            {/* Temple arch frame around image */}
            <div className="pt-arch-frame">
                <div className="pt-image-wrap pt-image-fashion">
                    {poster.image ? (
                        <img
                            src={poster.image}
                            alt={poster.productName}
                            className="pt-product-img"
                        />
                    ) : (
                        <div className="pt-image-placeholder">
                            👗
                        </div>
                    )}
                </div>
                {/* Urgency diagonal ribbon */}
                {poster.urgencyText && (
                    <div
                        className="pt-urgency-ribbon"
                        style={{
                            background:
                                poster.urgencyColor || '#D4AF37'
                        }}
                    >
                        {poster.urgencyText}
                    </div>
                )}
            </div>

            {/* Content zone */}
            <div className="pt-content pt-content-fashion">

                <h2 className="pt-headline pt-headline-fashion">
                    {poster.headline || poster.productName?.toUpperCase() || ''}
                </h2>

                {poster.productName &&
                    poster.productName.toUpperCase() !== (poster.headline || '').toUpperCase() && (
                        <div className="pt-product-name">
                            {poster.productName}
                        </div>
                    )}

                <div className="pt-gold-divider">
                    ── ✦ ──
                </div>

                {poster.tagline && (
                    <p className="pt-tagline pt-tagline-fashion">
                        {poster.tagline}
                    </p>
                )}

                {poster.price && (
                    <div className="pt-price-wrap">
                        <span className="pt-price-fashion">
                            {poster.price.toString().includes('₹')
                                ? poster.price
                                : `₹${poster.price}`}
                        </span>
                    </div>
                )}

                {poster.description && (
                    <p className="pt-desc pt-desc-fashion">
                        {poster.description}
                    </p>
                )}

            </div>

            {/* Footer */}
            <div className="pt-footer pt-footer-fashion">
                <div className="pt-peacock-strip" />
                {poster.cta && (
                    <div className="pt-cta pt-cta-fashion">
                        {poster.cta}
                    </div>
                )}
                {poster.contact && (
                    <div className="pt-contact pt-contact-fashion">
                        {poster.contact}
                    </div>
                )}
            </div>

        </div>
    )
}
