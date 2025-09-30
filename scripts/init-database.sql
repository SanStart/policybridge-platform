-- Bridgh Platform Database Schema
-- Run this script in your Neon database console

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('actionmaker', 'collaborator', 'reviewer', 'admin')),
    organization VARCHAR(200),
    phone VARCHAR(20),
    bio TEXT,
    tokens INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create thematic areas table
CREATE TABLE IF NOT EXISTS thematic_areas (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    color_class VARCHAR(50) DEFAULT 'bg-blue-100 text-blue-800',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create evidence content table
CREATE TABLE IF NOT EXISTS evidence_content (
    id SERIAL PRIMARY KEY,
    title VARCHAR(300) NOT NULL,
    content TEXT NOT NULL,
    summary TEXT NOT NULL,
    author_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    theme_id INTEGER REFERENCES thematic_areas(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'revision_requested', 'rejected')),
    file_url TEXT,
    downloads INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    assigned_reviewer_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    review_comments TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    reviewed_at TIMESTAMP,
    approved_at TIMESTAMP
);

-- Create speeches table
CREATE TABLE IF NOT EXISTS speeches (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    evidence_content_id INTEGER REFERENCES evidence_content(id) ON DELETE CASCADE,
    speech_type VARCHAR(20) NOT NULL,
    language VARCHAR(10) NOT NULL,
    audience VARCHAR(100),
    generated_speech TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create user activity table
CREATE TABLE IF NOT EXISTS user_activity (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    activity_type VARCHAR(20) NOT NULL,
    description VARCHAR(200),
    related_content_id INTEGER REFERENCES evidence_content(id) ON DELETE SET NULL,
    tokens_earned INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insert initial thematic areas
INSERT INTO thematic_areas (name, description, color_class) VALUES
('Malaria', 'Malaria prevention and treatment programs', 'bg-red-100 text-red-800'),
('HIV/AIDS', 'HIV prevention, testing, and treatment initiatives', 'bg-purple-100 text-purple-800'),
('Maternal Health', 'Maternal and child health programs', 'bg-pink-100 text-pink-800'),
('NTDs', 'Neglected Tropical Diseases prevention and control', 'bg-blue-100 text-blue-800'),
('Nutrition', 'Nutrition and food security programs', 'bg-green-100 text-green-800'),
('One Health Society', 'Integrated human, animal, and environmental health', 'bg-orange-100 text-orange-800'),
('Mental Health', 'Mental health and psychosocial support', 'bg-yellow-100 text-yellow-800'),
('Health Systems', 'Health system strengthening initiatives', 'bg-indigo-100 text-indigo-800')
ON CONFLICT (name) DO NOTHING;

-- Create admin user (password: admin123)
INSERT INTO users (email, password_hash, first_name, last_name, role, organization, is_verified) VALUES
('admin@bridgh.com', 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 'Admin', 'User', 'admin', 'Bridgh Global Health', true)
ON CONFLICT (email) DO NOTHING;

-- Create sample users for testing
INSERT INTO users (email, password_hash, first_name, last_name, role, organization, phone, bio, is_verified) VALUES
('actionmaker@bridgh.com', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Dr. John', 'Mwalimu', 'actionmaker', 'Ministry of Health Tanzania', '+255123456789', 'Senior health policy maker with 15 years experience', true),
('collaborator@bridgh.com', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Dr. Sarah', 'Johnson', 'collaborator', 'Tanzania Health Research Institute', '+255987654321', 'Public health researcher specializing in malaria prevention', true),
('reviewer@bridgh.com', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Prof. David', 'Mwangi', 'reviewer', 'University of Dar es Salaam', '+255456789123', 'Professor of Public Health with expertise in health policy review', true)
ON CONFLICT (email) DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_evidence_content_status ON evidence_content(status);
CREATE INDEX IF NOT EXISTS idx_evidence_content_author ON evidence_content(author_id);
CREATE INDEX IF NOT EXISTS idx_evidence_content_theme ON evidence_content(theme_id);
CREATE INDEX IF NOT EXISTS idx_user_activity_user ON user_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_speeches_user ON speeches(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);

-- Insert sample evidence content
INSERT INTO evidence_content (title, content, summary, author_id, theme_id, status, approved_at) VALUES
('Strengthening Malaria Prevention in Rural Communities', 
 'Comprehensive analysis of malaria prevention strategies in rural Tanzania, including bed net distribution, indoor residual spraying, and community health worker training programs.',
 'Evidence-based recommendations for scaling up malaria prevention interventions in rural communities through integrated community health approaches.',
 (SELECT id FROM users WHERE email = 'collaborator@bridgh.com'),
 (SELECT id FROM thematic_areas WHERE name = 'Malaria'),
 'approved',
 NOW()),
('HIV Testing and Treatment Scale-up Strategy',
 'Strategic framework for expanding HIV testing services and antiretroviral therapy access in Tanzania, with focus on key populations and geographic coverage.',
 'Comprehensive strategy for achieving 95-95-95 targets through innovative service delivery models and community engagement.',
 (SELECT id FROM users WHERE email = 'collaborator@bridgh.com'),
 (SELECT id FROM thematic_areas WHERE name = 'HIV/AIDS'),
 'approved',
 NOW()),
('One Health Approach to Zoonotic Disease Prevention',
 'Integrated approach to preventing zoonotic diseases through collaboration between human health, animal health, and environmental sectors.',
 'Framework for implementing One Health strategies to prevent and control zoonotic diseases at the human-animal-environment interface.',
 (SELECT id FROM users WHERE email = 'collaborator@bridgh.com'),
 (SELECT id FROM thematic_areas WHERE name = 'One Health Society'),
 'approved',
 NOW())
ON CONFLICT DO NOTHING;
