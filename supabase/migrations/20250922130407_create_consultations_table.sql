/*
  # Create consultations table for RevealIQ website

  1. New Tables
    - `consultations`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `organization_name` (text, required)
      - `preferred_time` (text, required)
      - `contact_number` (text, required)
      - `email` (text, required)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `consultations` table
    - Add policy for inserting consultation forms (public access)
    - Add policy for reading consultations (admin only)
*/

CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  organization_name text NOT NULL,
  preferred_time text NOT NULL,
  contact_number text NOT NULL,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert consultation forms
CREATE POLICY "Anyone can submit consultation forms"
  ON consultations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can read consultations (for admin access)
CREATE POLICY "Authenticated users can read consultations"
  ON consultations
  FOR SELECT
  TO authenticated
  USING (true);
