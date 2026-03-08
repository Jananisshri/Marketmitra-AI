export default function FestivalPoster({ poster }) {
    return (
        <div className="pt-wrap pt-festival"
            style={{
                background: `
          linear-gradient(
            150deg,
            #B71C1C 0%,
            #E53935 40%,
            #FF6F00 100%
          )`,
            }}
        >
            {/* Cinema hoarding border */}
            <div className="pt-border pt-border-cinema" />

            {/* Top */}
            <div className="pt-header pt-header-festival">
                <div className="pt-rangoli-strip" />
                <span className="pt-badge-festival">
                    🎉 {poster.badge || 'QUALITY PRODUCT'} 🎉
                </span>
                <span className="pt-lang-chip pt-lang-festival">
                    {poster.langLabel}
                </span>
            </div>

            {/* Product with starburst */}
            <div className="pt-starburst-wrap">
                <div className="pt-image-wrap pt-image-festival">
                    {poster.image ? (
                        <img
                            src={poster.image}
                            alt={poster.productName}
                            className="pt-product-img"
                        />
                    ) : (
                        <div className="pt-image-placeholder">
                            🎊
                        </div>
                    )}
                </div>
                {/* Price burst badge */}
                {poster.price && (
                    <div className="pt-price-burst">
                        {poster.price.toString().includes('₹')
                            ? poster.price
                            : `₹${poster.price}`}
                    </div>
                )}
            </div>

            {/* Urgency center strip */}
            {poster.urgencyText && (
                <div className="pt-urgency-strip-festival">
                    ⚡ {poster.urgencyText} ⚡
                </div>
            )}

            {/* Content */}
            <div className="pt-content pt-content-festival">

                <h2 className="pt-headline pt-headline-festival">
                    {poster.headline || poster.productName?.toUpperCase() || ''}
                </h2>

                {poster.productName &&
                    poster.productName.toUpperCase() !== (poster.headline || '').toUpperCase() && (
                        <div className="pt-product-name">
                            {poster.productName}
                        </div>
                    )}

                {poster.tagline && (
                    <p className="pt-tagline pt-tagline-festival">
                        {poster.tagline}
                    </p>
                )}

                {poster.description && (
                    <p className="pt-desc pt-desc-festival">
                        {poster.description}
                    </p>
                )}

            </div>

            {/* Footer */}
            <div className="pt-footer pt-footer-festival">
                <div className="pt-diya-strip">🪔 🪔 🪔</div>
                {poster.cta && (
                    <div className="pt-cta pt-cta-festival">
                        {poster.cta}
                    </div>
                )}
                {poster.contact && (
                    <div className="pt-contact pt-contact-festival">
                        {poster.contact}
                    </div>
                )}
            </div>

        </div>
    )
}
