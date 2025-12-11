-- ============================================
-- DevPortfolio Database Schema for Supabase
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- Projects Table
-- ============================================
CREATE TABLE projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  github_url TEXT,
  live_url TEXT,
  tech_stack TEXT[] DEFAULT '{}',
  layout_type VARCHAR(50) DEFAULT 'standard' CHECK (layout_type IN ('standard', 'minimal', 'immersive')),
  featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- Skills Table
-- ============================================
CREATE TABLE skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon_name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('frontend', 'backend', 'design', 'tools')),
  proficiency INTEGER DEFAULT 80 CHECK (proficiency >= 0 AND proficiency <= 100),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- Admin Users Table (for simple auth)
-- ============================================
CREATE TABLE admin_users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- Site Settings Table
-- ============================================
CREATE TABLE site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key VARCHAR(100) UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- Row Level Security Policies
-- ============================================

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read access for projects and skills
CREATE POLICY "Public can read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public can read skills" ON skills FOR SELECT USING (true);

-- Authenticated users can do everything
CREATE POLICY "Authenticated users can manage projects" ON projects 
  FOR ALL USING (auth.role() = 'authenticated');
  
CREATE POLICY "Authenticated users can manage skills" ON skills 
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage settings" ON site_settings 
  FOR ALL USING (auth.role() = 'authenticated');

-- ============================================
-- Indexes for performance
-- ============================================
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_sort ON projects(sort_order);
CREATE INDEX idx_skills_category ON skills(category);
CREATE INDEX idx_skills_sort ON skills(sort_order);

-- ============================================
-- Trigger for updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER skills_updated_at
  BEFORE UPDATE ON skills
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- Sample Data
-- ============================================
INSERT INTO projects (title, description, image_url, github_url, live_url, tech_stack, layout_type, featured, sort_order) VALUES
  ('E-Commerce Dashboard', 'A complete analytics dashboard for online stores featuring real-time data visualization and inventory management.', '/images/project1.jpg', 'https://github.com/user/project1', 'https://project1.demo.com', ARRAY['React', 'D3.js', 'Node.js'], 'standard', true, 1),
  ('TaskMaster App', 'Productivity application helping teams collaborate efficiently with Kanban boards and live chat.', '/images/project2.jpg', 'https://github.com/user/project2', 'https://project2.demo.com', ARRAY['Vue', 'Firebase', 'TypeScript'], 'immersive', true, 2),
  ('AI Image Gen', 'An interface connecting to Stable Diffusion API allowing users to generate art from text prompts.', '/images/project3.jpg', 'https://github.com/user/project3', 'https://project3.demo.com', ARRAY['Next.js', 'OpenAI', 'Python'], 'minimal', false, 3);

INSERT INTO skills (name, icon_name, category, proficiency, sort_order) VALUES
  ('JavaScript', 'javascript', 'frontend', 95, 1),
  ('React', 'react', 'frontend', 90, 2),
  ('TypeScript', 'typescript', 'frontend', 85, 3),
  ('Node.js', 'nodejs', 'backend', 88, 4),
  ('Python', 'python', 'backend', 80, 5),
  ('Figma', 'figma', 'design', 85, 6),
  ('Git', 'git', 'tools', 90, 7),
  ('Tailwind CSS', 'tailwindcss', 'frontend', 92, 8);
