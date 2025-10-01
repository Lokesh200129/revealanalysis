/*
  # Create job applications table and storage for RevealIQ website

  1. New Tables
    - `job_applications`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `job_role` (text, required)
      - `resume_url` (text, required)
      - `status` (text, default: 'pending')
      - `created_at` (timestamp)

  2. Storage
    - Create 'resumes' storage bucket for resume uploads

  3. Security
    - Enable RLS on `job_applications` table
    - Add policy for inserting job applications (public access)
    - Add policy for reading job applications (admin only)
    - Set up storage policies for resume uploads
*/

-- Create job applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  job_role text NOT NULL,
  resume_url text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'accepted', 'rejected')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit job applications
CREATE POLICY "Anyone can submit job applications"
  ON job_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can read job applications (for admin access)
CREATE POLICY "Authenticated users can read job applications"
  ON job_applications
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow anyone to update job application status (for admin use)
CREATE POLICY "Authenticated users can update job applications"
  ON job_applications
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create storage bucket for resumes
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', false);

-- Storage policies for resumes bucket
CREATE POLICY "Anyone can upload resumes"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'resumes');

CREATE POLICY "Authenticated users can view resumes"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'resumes');

CREATE POLICY "Authenticated users can update resumes"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'resumes');
