export default function FoodPoster({ poster }) {
    return (
        <div className="pt-wrap pt-food"
            style={{
                background: `
          linear-gradient(
            155deg,
            #1B4332 0%,
            #2D6A4F 50%,
            #1B4332 100%
          )`,
            }}
        >
            {/* Rangoli strip border */}
            <div className="pt-border pt-border-rangoli" />

            {/* Top */}
            <div className="pt-header pt-header-food">
                <div className="pt-leaf-strip">🌿 🌿 🌿</div>
                <span className="pt-badge-food">
                    {poster.badge || 'QUALITY PRODUCT'}
                </span>
                <span className="pt-lang-chip pt-lang-food">
                    {poster.langLabel}
                </span>
            </div>

            {/* Product with leaf frame */}
            <div className="pt-leaf-frame">
                <div className="pt-image-wrap pt-image-food">
                    {poster.image ? (
                        <img
                            src={poster.image}
                            alt={poster.productName}
                            className="pt-product-img"
                        />
                    ) : (
                        <div className="pt-image-placeholder">
                            🌾
                        </div>
                    )}
                </div>
            </div>

            {/* Urgency handwritten stamp */}
            {poster.urgencyText && (
                <div
                    className="pt-urgency-handstamp"
                    style={{
                        borderColor:
                            poster.urgencyColor || '#FF8C00'
                    }}
                >
                    {poster.urgencyText}
                </div>
            )}

            {/* Content */}
            <div className="pt-content pt-content-food">

                <h2 className="pt-headline pt-headline-food">
                    {poster.headline || poster.productName?.toUpperCase() || ''}
                </h2>

                {poster.productName &&
                    poster.productName.toUpperCase() !== (poster.headline || '').toUpperCase() && (
                        <div className="pt-product-name">
                            {poster.productName}
                        </div>
                    )}

                <div className="pt-lotus-divider-green">
                    🪷 ── 🪷
                </div>

                {poster.tagline && (
                    <p className="pt-tagline pt-tagline-food">
                        {poster.tagline}
                    </p>
                )}

                {poster.price && (
                    <div className="pt-price-wrap">
                        <span className="pt-price-food">
                            {poster.price.toString().includes('₹')
                                ? poster.price
                                : `₹${poster.price}`}
                        </span>
                    </div>
                )}

                {poster.description && (
                    <p className="pt-desc pt-desc-food">
                        {poster.description}
                    </p>
                )}

            </div>

            {/* Footer */}
            <div className="pt-footer pt-footer-food">
                <div className="pt-kolam-strip" />
                {poster.cta && (
                    <div className="pt-cta pt-cta-food">
                        {poster.cta}
                    </div>
                )}
                {poster.contact && (
                    <div className="pt-contact pt-contact-food">
                        {poster.contact}
                    </div>
                )}
            </div>

        </div>
    )
}
