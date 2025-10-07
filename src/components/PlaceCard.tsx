import { MapPin, Star, Navigation } from 'lucide-react';
import { Place } from '../lib/supabase';

interface PlaceCardProps {
  place: Place;
  distance?: number;
  userLocation?: { latitude: number; longitude: number } | null;
}

export function PlaceCard({ place, distance, userLocation }: PlaceCardProps) {
  const priceSymbol = '€'.repeat(place.price_level);

  const handleGetDirections = () => {
    const destination = `${place.latitude},${place.longitude}`;
    let mapsUrl: string;

    if (userLocation) {
      const origin = `${userLocation.latitude},${userLocation.longitude}`;
      mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    } else {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${destination}`;
    }

    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
      <div className="relative h-48 bg-stone-200 overflow-hidden">
        {place.image_url ? (
          <img
            src={place.image_url}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-100 to-stone-100">
            <MapPin className="w-16 h-16 text-stone-300" />
          </div>
        )}
        {place.metro_lines && (
          <div
            className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-white font-bold text-sm shadow-lg"
            style={{ backgroundColor: place.metro_lines.line_color }}
          >
            M{place.metro_lines.line_number}
          </div>
        )}
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-stone-800 group-hover:text-rose-600 transition-colors">
            {place.name}
          </h3>
          <span className="text-rose-500 font-semibold text-sm whitespace-nowrap">
            {priceSymbol}
          </span>
        </div>

        <p className="text-stone-600 text-sm line-clamp-2 leading-relaxed">
          {place.description}
        </p>

        <div className="flex items-center gap-4 text-sm text-stone-500">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-medium text-stone-700">{place.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{place.metro_station}</span>
          </div>
          {distance !== undefined && (
            <span className="text-rose-600 font-medium">
              {distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 pt-2">
          {place.categories && (
            <span className="inline-block px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-medium">
              {place.categories.name}
            </span>
          )}
          <button
            onClick={handleGetDirections}
            className="ml-auto flex items-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-sm font-medium transition-colors shadow-md hover:shadow-lg"
          >
            <Navigation className="w-4 h-4" />
            Y aller
          </button>
        </div>
      </div>
    </div>
  );
}
