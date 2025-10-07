import { Search, MapPin } from 'lucide-react';
import { Category, MetroLine } from '../lib/supabase';

interface FilterBarProps {
  categories: Category[];
  metroLines: MetroLine[];
  selectedCategory: string | null;
  selectedMetroLine: string | null;
  searchQuery: string;
  onCategoryChange: (categoryId: string | null) => void;
  onMetroLineChange: (lineId: string | null) => void;
  onSearchChange: (query: string) => void;
}

export function FilterBar({
  categories,
  metroLines,
  selectedCategory,
  selectedMetroLine,
  searchQuery,
  onCategoryChange,
  onMetroLineChange,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Rechercher un lieu..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border-2 border-stone-200 rounded-xl focus:outline-none focus:border-rose-400 transition-colors text-stone-800 placeholder:text-stone-400"
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wide">
          Catégories
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === null
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
            }`}
          >
            Tous
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wide flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Ligne de Métro
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onMetroLineChange(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedMetroLine === null
                ? 'bg-stone-800 text-white shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
            }`}
          >
            Toutes
          </button>
          {metroLines.map((line) => (
            <button
              key={line.id}
              onClick={() => onMetroLineChange(line.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all shadow-sm ${
                selectedMetroLine === line.id
                  ? 'ring-4 ring-stone-800/20 scale-105'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: selectedMetroLine === line.id ? line.line_color : 'white',
                color: selectedMetroLine === line.id ? 'white' : line.line_color,
                borderWidth: '2px',
                borderColor: line.line_color,
              }}
            >
              {line.line_number}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
