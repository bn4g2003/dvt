-- =============================================
-- IT JOB PLATFORM DATABASE
-- PostgreSQL Schema
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- 1. USERS & AUTH
-- =============================================

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'employer', 'candidate')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- =============================================
-- 2. COMPANIES (Employer Profile)
-- =============================================

CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    logo_url VARCHAR(500),
    description TEXT,
    company_size VARCHAR(50), -- '1-10', '11-50', '51-200', '201-500', '500+'
    location VARCHAR(255),
    website VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_companies_user ON companies(user_id);

-- =============================================
-- 3. CANDIDATE PROFILES
-- =============================================

CREATE TABLE IF NOT EXISTS candidate_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255),
    phone VARCHAR(20),
    location VARCHAR(255),
    title VARCHAR(255), -- "Backend Developer", "Fullstack Engineer"
    experience_years INT DEFAULT 0,
    expected_salary INT, -- VND
    work_type VARCHAR(50), -- 'onsite', 'remote', 'hybrid'
    bio TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_candidate_user ON candidate_profiles(user_id);

-- =============================================
-- 4. SKILLS (Master Data)
-- =============================================

CREATE TABLE IF NOT EXISTS skills (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50), -- 'language', 'framework', 'database', 'devops', 'tool'
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skills_name ON skills(name);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);

-- Insert common IT skills (Using ON CONFLICT to avoid errors on rerun)
INSERT INTO skills (name, category) 
VALUES
('JavaScript', 'language'),
('TypeScript', 'language'),
('Python', 'language'),
('Java', 'language'),
('C#', 'language'),
('Go', 'language'),
('PHP', 'language'),
('Ruby', 'language'),
('Kotlin', 'language'),
('Swift', 'language'),
('Rust', 'language'),
('C++', 'language'),
('SQL', 'language'),
('React', 'framework'),
('Vue.js', 'framework'),
('Angular', 'framework'),
('Next.js', 'framework'),
('Nuxt.js', 'framework'),
('Svelte', 'framework'),
('HTML', 'framework'),
('CSS', 'framework'),
('TailwindCSS', 'framework'),
('Bootstrap', 'framework'),
('Node.js', 'framework'),
('Express.js', 'framework'),
('NestJS', 'framework'),
('Spring Boot', 'framework'),
('Django', 'framework'),
('FastAPI', 'framework'),
('Flask', 'framework'),
('Laravel', 'framework'),
('.NET Core', 'framework'),
('Ruby on Rails', 'framework'),
('React Native', 'framework'),
('Flutter', 'framework'),
('iOS', 'framework'),
('Android', 'framework'),
('PostgreSQL', 'database'),
('MySQL', 'database'),
('MongoDB', 'database'),
('Redis', 'database'),
('Elasticsearch', 'database'),
('SQL Server', 'database'),
('Oracle', 'database'),
('SQLite', 'database'),
('Docker', 'devops'),
('Kubernetes', 'devops'),
('AWS', 'devops'),
('Azure', 'devops'),
('GCP', 'devops'),
('CI/CD', 'devops'),
('Jenkins', 'devops'),
('GitLab CI', 'devops'),
('GitHub Actions', 'devops'),
('Terraform', 'devops'),
('Ansible', 'devops'),
('Linux', 'devops'),
('Nginx', 'devops'),
('Machine Learning', 'data'),
('Deep Learning', 'data'),
('TensorFlow', 'data'),
('PyTorch', 'data'),
('Pandas', 'data'),
('NumPy', 'data'),
('Spark', 'data'),
('Hadoop', 'data'),
('NLP', 'data'),
('Computer Vision', 'data'),
('Git', 'tool'),
('Jira', 'tool'),
('Confluence', 'tool'),
('Figma', 'tool'),
('Postman', 'tool'),
('Swagger', 'tool'),
('GraphQL', 'tool'),
('REST API', 'tool'),
('Agile', 'tool'),
('Scrum', 'tool')
ON CONFLICT (name) DO NOTHING;

-- =============================================
-- 5. JOBS
-- =============================================

CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    level VARCHAR(50), -- 'intern', 'fresher', 'junior', 'middle', 'senior', 'lead', 'manager'
    experience_min INT DEFAULT 0,
    experience_max INT,
    salary_min INT,
    salary_max INT,
    salary_visible BOOLEAN DEFAULT true,
    location VARCHAR(255),
    work_type VARCHAR(50) DEFAULT 'onsite', -- 'onsite', 'remote', 'hybrid'
    description TEXT,
    requirements TEXT,
    benefits TEXT,
    is_active BOOLEAN DEFAULT true,
    deadline DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_jobs_company ON jobs(company_id);
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_jobs_level ON jobs(level);
CREATE INDEX IF NOT EXISTS idx_jobs_location ON jobs(location);
CREATE INDEX IF NOT EXISTS idx_jobs_created ON jobs(created_at DESC);

-- =============================================
-- 6. JOB SKILLS (Many-to-Many)
-- =============================================

CREATE TABLE IF NOT EXISTS job_skills (
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    skill_id INT NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    is_required BOOLEAN DEFAULT true, -- required vs nice-to-have
    PRIMARY KEY (job_id, skill_id)
);

CREATE INDEX IF NOT EXISTS idx_job_skills_job ON job_skills(job_id);
CREATE INDEX IF NOT EXISTS idx_job_skills_skill ON job_skills(skill_id);

-- =============================================
-- 7. CVs (Original Files)
-- =============================================

CREATE TABLE IF NOT EXISTS cvs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    filename VARCHAR(255) NOT NULL,
    file_url VARCHAR(500),
    file_type VARCHAR(20), -- 'pdf', 'docx', 'image'
    raw_text TEXT, -- extracted text
    is_default BOOLEAN DEFAULT false,
    uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cvs_user ON cvs(user_id);

-- =============================================
-- 8. CV PARSED (NER Output)
-- =============================================

CREATE TABLE IF NOT EXISTS cv_parsed (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cv_id UUID UNIQUE NOT NULL REFERENCES cvs(id) ON DELETE CASCADE,
    
    -- Parsed fields from NER
    name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    location VARCHAR(255),
    
    -- Arrays stored as JSON for flexibility
    positions JSONB DEFAULT '[]',
    organizations JSONB DEFAULT '[]',
    years JSONB DEFAULT '[]',
    degrees JSONB DEFAULT '[]',
    schools JSONB DEFAULT '[]',
    experience JSONB DEFAULT '[]',
    raw_data JSONB,
    
    parsed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cv_parsed_cv ON cv_parsed(cv_id);

-- =============================================
-- 9. CV SKILLS (Many-to-Many)
-- =============================================

CREATE TABLE IF NOT EXISTS cv_skills (
    cv_id UUID NOT NULL REFERENCES cvs(id) ON DELETE CASCADE,
    skill_id INT NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    confidence DECIMAL(3,2) DEFAULT 1.0, -- NER confidence score
    PRIMARY KEY (cv_id, skill_id)
);

CREATE INDEX IF NOT EXISTS idx_cv_skills_cv ON cv_skills(cv_id);
CREATE INDEX IF NOT EXISTS idx_cv_skills_skill ON cv_skills(skill_id);

-- =============================================
-- 10. APPLICATIONS
-- =============================================

CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    candidate_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    cv_id UUID NOT NULL REFERENCES cvs(id),
    
    match_score DECIMAL(5,2), -- 0-100
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'accepted', 'rejected'
    employer_note TEXT,
    
    applied_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(job_id, candidate_id)
);

CREATE INDEX IF NOT EXISTS idx_applications_job ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_candidate ON applications(candidate_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_match ON applications(match_score DESC);
CREATE INDEX IF NOT EXISTS idx_applications_applied ON applications(applied_at DESC);

-- =============================================
-- 11. NOTIFICATIONS
-- =============================================

CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50),
    is_read BOOLEAN DEFAULT false,
    related_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);

-- =============================================
-- 12. VIEWS
-- =============================================

-- View: Job với skills
CREATE OR REPLACE VIEW v_jobs_with_skills AS
SELECT 
    j.*,
    c.name as company_name,
    c.logo_url as company_logo,
    ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL) as skills
FROM jobs j
JOIN companies c ON j.company_id = c.id
LEFT JOIN job_skills js ON j.id = js.job_id
LEFT JOIN skills s ON js.skill_id = s.id
GROUP BY j.id, c.name, c.logo_url;

-- View: CV với skills
CREATE OR REPLACE VIEW v_cvs_with_skills AS
SELECT 
    cv.*,
    cp.name as parsed_name,
    cp.email as parsed_email,
    cp.phone as parsed_phone,
    cp.positions,
    cp.organizations,
    ARRAY_AGG(s.name) FILTER (WHERE s.name IS NOT NULL) as skills
FROM cvs cv
LEFT JOIN cv_parsed cp ON cv.id = cp.cv_id
LEFT JOIN cv_skills cs ON cv.id = cs.cv_id
LEFT JOIN skills s ON cs.skill_id = s.id
GROUP BY cv.id, cp.id;

-- View: Applications với thông tin đầy đủ
CREATE OR REPLACE VIEW v_applications_full AS
SELECT 
    a.*,
    j.title as job_title,
    c.name as company_name,
    cp.name as candidate_name,
    cp.email as candidate_email,
    cp.phone as candidate_phone
FROM applications a
JOIN jobs j ON a.job_id = j.id
JOIN companies c ON j.company_id = c.id
LEFT JOIN cv_parsed cp ON a.cv_id = cp.cv_id;

-- =============================================
-- 13. FUNCTIONS & TRIGGERS
-- =============================================

-- Function: Tính match score
CREATE OR REPLACE FUNCTION calculate_match_score(p_cv_id UUID, p_job_id UUID)
RETURNS DECIMAL AS $$
DECLARE
    v_job_skills INT[];
    v_cv_skills INT[];
    v_matched INT;
    v_total INT;
BEGIN
    SELECT ARRAY_AGG(skill_id) INTO v_job_skills FROM job_skills WHERE job_id = p_job_id;
    SELECT ARRAY_AGG(skill_id) INTO v_cv_skills FROM cv_skills WHERE cv_id = p_cv_id;
    
    IF v_job_skills IS NULL OR v_cv_skills IS NULL THEN RETURN 0; END IF;
    
    SELECT COUNT(*) INTO v_matched FROM unnest(v_job_skills) js WHERE js = ANY(v_cv_skills);
    v_total := array_length(v_job_skills, 1);
    IF v_total = 0 THEN RETURN 0; END IF;
    
    RETURN ROUND((v_matched::DECIMAL / v_total) * 100, 2);
END;
$$ LANGUAGE plpgsql;

-- Function: Auto update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Set up triggers
DO $$
BEGIN
    -- users
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_users_updated') THEN
        CREATE TRIGGER tr_users_updated BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    END IF;
    -- companies
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_companies_updated') THEN
        CREATE TRIGGER tr_companies_updated BEFORE UPDATE ON companies FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    END IF;
    -- candidate_profiles
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_candidate_profiles_updated') THEN
        CREATE TRIGGER tr_candidate_profiles_updated BEFORE UPDATE ON candidate_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    END IF;
    -- jobs
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_jobs_updated') THEN
        CREATE TRIGGER tr_jobs_updated BEFORE UPDATE ON jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    END IF;
    -- applications
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'tr_applications_updated') THEN
        CREATE TRIGGER tr_applications_updated BEFORE UPDATE ON applications FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    END IF;
END $$;
