import ArtisanPoster from './ArtisanPoster'
import FashionPoster from './FashionPoster'
import LuxuryPoster from './LuxuryPoster'
import FestivalPoster from './FestivalPoster'
import FoodPoster from './FoodPoster'
import AdPoster from '../../App' // Wait, AdPoster is in App.jsx.. 

export default function PosterRenderer({ poster }) {

    const template = poster?.template || 'default'

    console.log('🖼️ Rendering template:', template)

    switch (template) {
        case 'artisan_handmade':
            return <ArtisanPoster poster={poster} />
        case 'fashion_clothing':
            return <FashionPoster poster={poster} />
        case 'jewellery_luxury':
            return <LuxuryPoster poster={poster} />
        case 'festival_sale':
            return <FestivalPoster poster={poster} />
        case 'food_organic':
            return <FoodPoster poster={poster} />
        default:
            return <ArtisanPoster poster={poster} />
    }
}
