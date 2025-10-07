import { MapPin, Navigation } from 'lucide-react';

interface HeaderProps {
  hasLocation: boolean;
  locationError: string | null;
}

export function Header({ hasLocation, locationError }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-rose-50 via-white to-stone-50 border-b-2 border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-10 h-10 text-rose-500" />
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight">
              Paris Bon Plan
            </h1>
          </div>
          <p className="text-lg text-stone-600 max-w-2xl leading-relaxed">
            Découvrez les meilleures adresses parisiennes près de chez vous
          </p>

          {hasLocation && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
              <Navigation className="w-4 h-4" />
              <span>Géolocalisation activée</span>
            </div>
          )}

          {locationError && (
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm">
              <MapPin className="w-4 h-4" />
              <span>Géolocalisation désactivée - affichage de tous les lieux</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
