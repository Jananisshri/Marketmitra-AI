export default function ArtisanPoster({ poster }) {
    return (
        <div className="pt-wrap pt-artisan"
            style={{
                background: `
          linear-gradient(
            160deg,
            #3B1F0A 0%,
            #6B3A1F 40%,
            #8B4513 100%
          )`,
            }}
        >
            {/* Block print border frame */}
            <div className="pt-border pt-border-blockprint" />

            {/* Top header band */}
            <div className="pt-header pt-header-artisan">
                <div className="pt-paisley-strip" />
                <span className="pt-badge-artisan">
                    {poster.badge || 'QUALITY PRODUCT'}
                </span>
                <span className="pt-lang-chip">
                    {poster.langLabel}
                </span>
            </div>

            {/* Product image — hero */}
            <div className="pt-image-wrap pt-image-artisan">
                {poster.image ? (
                    <img
                        src={poster.image}
                        alt={poster.productName}
                        className="pt-product-img"
                    />
                ) : (
                    <div className="pt-image-placeholder">
                        🖼️
                    </div>
                )}
                {/* Urgency stamp on image */}
                {poster.urgencyText && (
                    <div
                        className="pt-urgency-stamp"
                        style={{
                            background:
                                poster.urgencyColor || '#C0392B'
                        }}
                    >
                        {poster.urgencyText}
                    </div>
                )}
            </div>

            {/* Content zone */}
            <div className="pt-content pt-content-artisan">

                {/* Headline */}
                <h2 className="pt-headline pt-headline-artisan">
                    {poster.headline || poster.productName?.toUpperCase() || ''}
                </h2>

                {poster.productName &&
                    poster.productName.toUpperCase() !== (poster.headline || '').toUpperCase() && (
                        <div className="pt-product-name">
                            {poster.productName}
                        </div>
                    )}

                {/* Divider — lotus pattern */}
                <div className="pt-lotus-divider">
                    ❈ ── ❈ ── ❈
                </div>

                {/* Tagline */}
                {poster.tagline && (
                    <p className="pt-tagline pt-tagline-artisan">
                        {poster.tagline}
                    </p>
                )}

                {/* Price badge */}
                {poster.price && (
                    <div className="pt-price-wrap">
                        <span className="pt-price-artisan">
                            {poster.price.toString().includes('₹')
                                ? poster.price
                                : `₹${poster.price}`}
                        </span>
                    </div>
                )}

                {/* Description */}
                {poster.description && (
                    <p className="pt-desc pt-desc-artisan">
                        {poster.description}
                    </p>
                )}

            </div>

            {/* CTA + Contact bottom bar */}
            <div className="pt-footer pt-footer-artisan">
                <div className="pt-hamsa-strip" />
                {poster.cta && (
                    <div className="pt-cta pt-cta-artisan">
                        {poster.cta}
                    </div>
                )}
                {poster.contact && (
                    <div className="pt-contact pt-contact-artisan">
                        {poster.contact}
                    </div>
                )}
            </div>

        </div>
    )
}
