/*
  # Create Places Discovery Schema

  ## Overview
  This migration creates the database schema for a Paris places discovery app
  with geolocation and metro line filtering capabilities.

  ## New Tables
  
  ### `metro_lines`
  - `id` (uuid, primary key) - Unique identifier
  - `line_number` (text, unique) - Metro line number (e.g., "1", "2", "14")
  - `line_color` (text) - Official line color for UI
  - `created_at` (timestamptz) - Record creation timestamp

  ### `categories`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text, unique) - Category name (e.g., "Restaurant", "Bar", "Café")
  - `slug` (text, unique) - URL-friendly category identifier
  - `icon` (text) - Icon name for UI
  - `created_at` (timestamptz) - Record creation timestamp

  ### `places`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Place name
  - `description` (text) - Place description
  - `category_id` (uuid, foreign key) - Reference to categories table
  - `address` (text) - Full address
  - `arrondissement` (integer) - Paris arrondissement (1-20)
  - `latitude` (numeric) - Geolocation latitude
  - `longitude` (numeric) - Geolocation longitude
  - `metro_station` (text) - Nearest metro station name
  - `metro_line_id` (uuid, foreign key) - Reference to metro_lines table
  - `rating` (numeric) - Place rating (0-5)
  - `price_level` (integer) - Price indicator (1-4, € to €€€€)
  - `image_url` (text) - Place image URL
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on all tables
  - Allow public read access (authenticated and anonymous users can view places)
  - Restrict write operations to authenticated users only

  ## Important Notes
  1. All tables use RLS for security
  2. Public read access allows anyone to discover places
  3. Geolocation fields use numeric type for precision
  4. Metro line colors stored for consistent UI theming
*/

-- Create metro_lines table
CREATE TABLE IF NOT EXISTS metro_lines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  line_number text UNIQUE NOT NULL,
  line_color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create places table
CREATE TABLE IF NOT EXISTS places (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  address text NOT NULL,
  arrondissement integer NOT NULL CHECK (arrondissement >= 1 AND arrondissement <= 20),
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  metro_station text NOT NULL,
  metro_line_id uuid NOT NULL REFERENCES metro_lines(id) ON DELETE CASCADE,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  price_level integer DEFAULT 2 CHECK (price_level >= 1 AND price_level <= 4),
  image_url text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE metro_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE places ENABLE ROW LEVEL SECURITY;

-- RLS Policies for metro_lines
CREATE POLICY "Anyone can view metro lines"
  ON metro_lines FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert metro lines"
  ON metro_lines FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for categories
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- RLS Policies for places
CREATE POLICY "Anyone can view places"
  ON places FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert places"
  ON places FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update places"
  ON places FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete places"
  ON places FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_places_category ON places(category_id);
CREATE INDEX IF NOT EXISTS idx_places_metro_line ON places(metro_line_id);
CREATE INDEX IF NOT EXISTS idx_places_arrondissement ON places(arrondissement);
CREATE INDEX IF NOT EXISTS idx_places_location ON places(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_places_rating ON places(rating DESC);