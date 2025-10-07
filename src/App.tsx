import { useState, useEffect, useMemo } from 'react';
import { supabase, Place, Category, MetroLine } from './lib/supabase';
import { useGeolocation, calculateDistance } from './hooks/useGeolocation';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { PlaceCard } from './components/PlaceCard';
import { Loader2 } from 'lucide-react';

function App() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [metroLines, setMetroLines] = useState<MetroLine[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMetroLine, setSelectedMetroLine] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const { latitude, longitude, error: locationError } = useGeolocation();

  useEffect(() => {
    async function fetchData() {
      try {
        const [placesResult, categoriesResult, metroLinesResult] = await Promise.all([
          supabase
            .from('places')
            .select('*, categories(*), metro_lines(*)')
            .order('rating', { ascending: false }),
          supabase.from('categories').select('*').order('name'),
          supabase
            .from('metro_lines')
            .select('*')
            .order('line_number'),
        ]);

        if (placesResult.data) setPlaces(placesResult.data);
        if (categoriesResult.data) setCategories(categoriesResult.data);
        if (metroLinesResult.data) setMetroLines(metroLinesResult.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredPlaces = useMemo(() => {
    let filtered = places;

    if (selectedCategory) {
      filtered = filtered.filter((place) => place.category_id === selectedCategory);
    }

    if (selectedMetroLine) {
      filtered = filtered.filter((place) => place.metro_line_id === selectedMetroLine);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (place) =>
          place.name.toLowerCase().includes(query) ||
          place.description.toLowerCase().includes(query) ||
          place.metro_station.toLowerCase().includes(query)
      );
    }

    if (latitude && longitude) {
      return filtered
        .map((place) => ({
          ...place,
          distance: calculateDistance(latitude, longitude, place.latitude, place.longitude),
        }))
        .sort((a, b) => a.distance - b.distance);
    }

    return filtered;
  }, [places, selectedCategory, selectedMetroLine, searchQuery, latitude, longitude]);

  return (
    <div className="min-h-screen">
      <Header hasLocation={!!(latitude && longitude)} locationError={locationError} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <FilterBar
          categories={categories}
          metroLines={metroLines}
          selectedCategory={selectedCategory}
          selectedMetroLine={selectedMetroLine}
          searchQuery={searchQuery}
          onCategoryChange={setSelectedCategory}
          onMetroLineChange={setSelectedMetroLine}
          onSearchChange={setSearchQuery}
        />

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-rose-500 animate-spin" />
          </div>
        ) : filteredPlaces.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-stone-600">
              Aucun lieu trouvé avec ces critères
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-stone-800">
                {filteredPlaces.length} lieu{filteredPlaces.length > 1 ? 'x' : ''} trouvé{filteredPlaces.length > 1 ? 's' : ''}
              </h2>
              {latitude && longitude && (
                <p className="text-sm text-stone-600">
                  Triés par distance
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  distance={'distance' in place ? (place as any).distance : undefined}
                  userLocation={
                    latitude && longitude ? { latitude, longitude } : null
                  }
                />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="bg-stone-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p className="text-stone-300">
            Paris Bon Plan - Découvrez la capitale autrement
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
