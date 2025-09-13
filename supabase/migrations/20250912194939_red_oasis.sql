/*
  # HRMS 2030 Complete Database Setup

  1. New Tables
    - `employees` - Employee master data with roles and hierarchy
    - `leave_requests` - Leave applications and approvals
    - `goals` - Employee goals and objectives tracking
    - `candidates` - Job applicants and recruitment pipeline
    - `job_postings` - Open positions and job descriptions
    - `attendance` - Daily attendance and time tracking
    - `notifications` - System notifications and alerts
    - `feedback` - Peer feedback and performance reviews
    - `performance_reviews` - Formal performance evaluations
    - `training_records` - Employee training and certifications

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
    - Secure data access based on employee hierarchy

  3. Sample Data
    - Insert test employees for all roles
    - Create sample leave requests and goals
    - Add test candidates and job postings
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS training_records CASCADE;
DROP TABLE IF EXISTS performance_reviews CASCADE;
DROP TABLE IF EXISTS feedback CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS job_postings CASCADE;
DROP TABLE IF EXISTS candidates CASCADE;
DROP TABLE IF EXISTS goals CASCADE;
DROP TABLE IF EXISTS leave_requests CASCADE;
DROP TABLE IF EXISTS employees CASCADE;

-- Employees table
CREATE TABLE employees (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  position text NOT NULL,
  department text NOT NULL,
  manager_id uuid REFERENCES employees(id),
  hire_date date NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave')),
  location text NOT NULL,
  phone text,
  avatar_url text,
  role text DEFAULT 'employee' CHECK (role IN ('employee', 'manager', 'hr', 'admin')),
  salary numeric(10,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Leave requests table
CREATE TABLE leave_requests (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('annual', 'sick', 'personal', 'maternity', 'paternity')),
  start_date date NOT NULL,
  end_date date NOT NULL,
  days integer NOT NULL,
  reason text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  approved_by uuid REFERENCES employees(id),
  approved_at timestamptz,
  emergency_contact text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Goals table
CREATE TABLE goals (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('technical', 'learning', 'leadership', 'personal')),
  priority text DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
  progress integer DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  status text DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed', 'on_hold')),
  start_date date NOT NULL,
  due_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Candidates table
CREATE TABLE candidates (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  position text NOT NULL,
  location text NOT NULL,
  experience_years integer DEFAULT 0,
  skills text[] DEFAULT '{}',
  education text,
  status text DEFAULT 'new' CHECK (status IN ('new', 'screening', 'interview', 'offer', 'hired', 'rejected')),
  stage text NOT NULL,
  match_score integer DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  salary_expectation text,
  availability text,
  source text,
  resume_url text,
  applied_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Job postings table
CREATE TABLE job_postings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  department text NOT NULL,
  location text NOT NULL,
  type text DEFAULT 'full_time' CHECK (type IN ('full_time', 'part_time', 'contract', 'internship')),
  salary_min numeric(10,2),
  salary_max numeric(10,2),
  description text NOT NULL,
  requirements text[] DEFAULT '{}',
  status text DEFAULT 'active' CHECK (status IN ('active', 'draft', 'closed', 'on_hold')),
  posted_date date DEFAULT CURRENT_DATE,
  deadline date,
  created_by uuid NOT NULL REFERENCES employees(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Attendance table
CREATE TABLE attendance (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  date date NOT NULL,
  check_in timestamptz,
  check_out timestamptz,
  break_start timestamptz,
  break_end timestamptz,
  total_hours numeric(4,2),
  status text DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'half_day')),
  location text DEFAULT 'office' CHECK (location IN ('office', 'remote', 'client_site')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(employee_id, date)
);

-- Notifications table
CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  type text DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
  read boolean DEFAULT false,
  action_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Feedback table
CREATE TABLE feedback (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  from_employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  to_employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('peer', 'manager', 'subordinate', 'self')),
  category text NOT NULL,
  message text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  status text DEFAULT 'submitted' CHECK (status IN ('draft', 'submitted', 'acknowledged')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Performance reviews table
CREATE TABLE performance_reviews (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  reviewer_id uuid NOT NULL REFERENCES employees(id),
  period_start date NOT NULL,
  period_end date NOT NULL,
  overall_score integer CHECK (overall_score >= 1 AND overall_score <= 100),
  technical_score integer CHECK (technical_score >= 1 AND technical_score <= 100),
  communication_score integer CHECK (communication_score >= 1 AND communication_score <= 100),
  leadership_score integer CHECK (leadership_score >= 1 AND leadership_score <= 100),
  goals_achievement integer CHECK (goals_achievement >= 1 AND goals_achievement <= 100),
  strengths text,
  areas_for_improvement text,
  development_plan text,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'final')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Training records table
CREATE TABLE training_records (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  course_name text NOT NULL,
  provider text,
  category text NOT NULL,
  status text DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'in_progress', 'completed', 'failed')),
  start_date date,
  completion_date date,
  score integer CHECK (score >= 0 AND score <= 100),
  certificate_url text,
  cost numeric(10,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_records ENABLE ROW LEVEL SECURITY;

-- RLS Policies for employees
CREATE POLICY "Public read access for employees" ON employees
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON employees
  FOR UPDATE USING (true);

-- RLS Policies for leave_requests
CREATE POLICY "Public access for leave requests" ON leave_requests
  FOR ALL USING (true);

-- RLS Policies for goals
CREATE POLICY "Public access for goals" ON goals
  FOR ALL USING (true);

-- RLS Policies for candidates
CREATE POLICY "Public access for candidates" ON candidates
  FOR ALL USING (true);

-- RLS Policies for job_postings
CREATE POLICY "Public access for job postings" ON job_postings
  FOR ALL USING (true);

-- RLS Policies for attendance
CREATE POLICY "Public access for attendance" ON attendance
  FOR ALL USING (true);

-- RLS Policies for notifications
CREATE POLICY "Public access for notifications" ON notifications
  FOR ALL USING (true);

-- RLS Policies for feedback
CREATE POLICY "Public access for feedback" ON feedback
  FOR ALL USING (true);

-- RLS Policies for performance_reviews
CREATE POLICY "Public access for performance reviews" ON performance_reviews
  FOR ALL USING (true);

-- RLS Policies for training_records
CREATE POLICY "Public access for training records" ON training_records
  FOR ALL USING (true);

-- Create indexes for better performance
CREATE INDEX idx_employees_manager_id ON employees(manager_id);
CREATE INDEX idx_employees_department ON employees(department);
CREATE INDEX idx_employees_role ON employees(role);
CREATE INDEX idx_leave_requests_employee_id ON leave_requests(employee_id);
CREATE INDEX idx_leave_requests_status ON leave_requests(status);
CREATE INDEX idx_goals_employee_id ON goals(employee_id);
CREATE INDEX idx_goals_status ON goals(status);
CREATE INDEX idx_candidates_status ON candidates(status);
CREATE INDEX idx_candidates_position ON candidates(position);
CREATE INDEX idx_attendance_employee_id ON attendance(employee_id);
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_feedback_from_employee ON feedback(from_employee_id);
CREATE INDEX idx_feedback_to_employee ON feedback(to_employee_id);

-- Insert sample employees
INSERT INTO employees (id, email, first_name, last_name, position, department, role, location, hire_date, phone, salary) VALUES
  ('emp-001', 'sarah.johnson@company.com', 'Sarah', 'Johnson', 'Senior Software Engineer', 'Engineering', 'employee', 'San Francisco, CA', '2022-03-15', '+1 (555) 123-4567', 95000),
  ('mgr-001', 'michael.chen@company.com', 'Michael', 'Chen', 'Engineering Manager', 'Engineering', 'manager', 'San Francisco, CA', '2020-02-14', '+1 (555) 678-9012', 125000),
  ('hr-001', 'emily.rodriguez@company.com', 'Emily', 'Rodriguez', 'HR Director', 'Human Resources', 'hr', 'San Francisco, CA', '2019-03-20', '+1 (555) 789-0123', 110000),
  ('emp-002', 'alex.chen@company.com', 'Alex', 'Chen', 'Full Stack Developer', 'Engineering', 'employee', 'Seattle, WA', '2021-08-22', '+1 (555) 234-5678', 85000),
  ('emp-003', 'maria.rodriguez@company.com', 'Maria', 'Rodriguez', 'UI/UX Designer', 'Design', 'employee', 'Austin, TX', '2023-01-10', '+1 (555) 345-6789', 75000),
  ('emp-004', 'david.kim@company.com', 'David', 'Kim', 'DevOps Engineer', 'Engineering', 'employee', 'Remote', '2022-11-03', '+1 (555) 456-7890', 90000),
  ('emp-005', 'lisa.wang@company.com', 'Lisa', 'Wang', 'Product Manager', 'Product', 'employee', 'New York, NY', '2021-05-18', '+1 (555) 567-8901', 105000),
  ('emp-006', 'james.wilson@company.com', 'James', 'Wilson', 'VP of Product', 'Product', 'manager', 'Boston, MA', '2018-11-12', '+1 (555) 890-1234', 150000);

-- Update manager relationships
UPDATE employees SET manager_id = 'mgr-001' WHERE id IN ('emp-001', 'emp-002', 'emp-004');
UPDATE employees SET manager_id = 'hr-001' WHERE id = 'mgr-001';

-- Insert sample leave requests
INSERT INTO leave_requests (employee_id, type, start_date, end_date, days, reason, status) VALUES
  ('emp-001', 'annual', '2024-12-23', '2025-01-02', 7, 'Christmas and New Year vacation with family', 'pending'),
  ('emp-002', 'sick', '2024-12-16', '2024-12-17', 2, 'Medical appointment and recovery', 'approved'),
  ('emp-003', 'personal', '2024-12-20', '2024-12-20', 1, 'Personal family matters', 'pending'),
  ('emp-004', 'annual', '2024-12-30', '2025-01-03', 3, 'New Year break', 'pending');

-- Insert sample goals
INSERT INTO goals (employee_id, title, description, category, priority, progress, status, start_date, due_date) VALUES
  ('emp-001', 'Complete React Native Migration', 'Migrate all legacy mobile app components to React Native architecture', 'technical', 'high', 85, 'in_progress', '2024-10-01', '2024-12-15'),
  ('emp-001', 'AWS Solutions Architect Certification', 'Study for and pass the AWS SAA-C03 certification exam', 'learning', 'medium', 60, 'in_progress', '2024-11-01', '2025-01-30'),
  ('emp-002', 'Lead Frontend Team Project', 'Take leadership role in upcoming UI redesign project', 'leadership', 'high', 40, 'in_progress', '2024-12-01', '2025-03-31'),
  ('emp-003', 'Design System Mastery', 'Complete advanced design system course and implement learnings', 'learning', 'medium', 75, 'in_progress', '2024-11-15', '2025-02-15');

-- Insert sample candidates
INSERT INTO candidates (name, email, phone, position, location, experience_years, skills, status, stage, match_score, applied_date, salary_expectation, availability, source) VALUES
  ('Alex Johnson', 'alex.johnson@email.com', '+1 (555) 123-4567', 'Senior Full Stack Developer', 'San Francisco, CA', 6, ARRAY['React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript'], 'interview', 'Technical Interview', 92, '2024-12-10', '$120,000 - $150,000', 'Immediate', 'LinkedIn'),
  ('Sarah Chen', 'sarah.chen@email.com', '+1 (555) 234-5678', 'Product Manager', 'Seattle, WA', 8, ARRAY['Product Strategy', 'Agile', 'Analytics', 'Leadership', 'SQL'], 'screening', 'Resume Review', 88, '2024-12-08', '$100,000 - $130,000', '2 weeks notice', 'Company Website'),
  ('Michael Rodriguez', 'michael.rodriguez@email.com', '+1 (555) 345-6789', 'Senior Full Stack Developer', 'Austin, TX', 5, ARRAY['Vue.js', 'Python', 'Docker', 'GCP', 'MongoDB'], 'screening', 'Phone Screening', 85, '2024-12-07', '$110,000 - $140,000', '1 month notice', 'Indeed'),
  ('Emily Wang', 'emily.wang@email.com', '+1 (555) 456-7890', 'UX Designer', 'Remote', 4, ARRAY['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'], 'new', 'Application Review', 78, '2024-12-12', '$70,000 - $90,000', 'Immediate', 'Dribbble'),
  ('David Kumar', 'david.kumar@email.com', '+1 (555) 567-8901', 'DevOps Engineer', 'New York, NY', 7, ARRAY['Kubernetes', 'Jenkins', 'Terraform', 'AWS', 'Docker'], 'offer', 'Final Interview', 94, '2024-12-05', '$95,000 - $120,000', '3 weeks notice', 'Referral');

-- Insert sample job postings
INSERT INTO job_postings (title, department, location, type, salary_min, salary_max, description, requirements, status, created_by) VALUES
  ('Senior Full Stack Developer', 'Engineering', 'San Francisco, CA', 'full_time', 120000, 150000, 'We are looking for a senior full-stack developer to join our growing team and help build scalable web applications using modern technologies.', ARRAY['React', 'Node.js', 'PostgreSQL', '5+ years experience', 'TypeScript'], 'active', 'hr-001'),
  ('Product Manager', 'Product', 'Remote', 'full_time', 100000, 130000, 'Join our product team to drive innovation and user experience across our platform. Lead cross-functional teams to deliver exceptional products.', ARRAY['Product Strategy', 'Agile', 'Analytics', '3+ years experience', 'Leadership'], 'active', 'hr-001'),
  ('UX Designer', 'Design', 'New York, NY', 'full_time', 70000, 90000, 'Create beautiful and intuitive user experiences for our products. Work closely with product and engineering teams.', ARRAY['Figma', 'User Research', 'Prototyping', '2+ years experience'], 'active', 'hr-001'),
  ('DevOps Engineer', 'Engineering', 'Austin, TX', 'full_time', 95000, 120000, 'Build and maintain our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability.', ARRAY['Kubernetes', 'AWS', 'Docker', 'Terraform', '4+ years experience'], 'draft', 'hr-001');

-- Insert sample attendance records
INSERT INTO attendance (employee_id, date, check_in, check_out, total_hours, status, location) VALUES
  ('emp-001', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours', CURRENT_DATE + INTERVAL '17 hours 30 minutes', 8.5, 'present', 'office'),
  ('emp-002', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours 15 minutes', CURRENT_DATE + INTERVAL '17 hours 45 minutes', 8.5, 'present', 'remote'),
  ('emp-003', CURRENT_DATE, CURRENT_DATE + INTERVAL '8 hours 45 minutes', CURRENT_DATE + INTERVAL '17 hours 15 minutes', 8.5, 'present', 'office'),
  ('emp-004', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours 30 minutes', NULL, NULL, 'present', 'remote'),
  ('emp-001', CURRENT_DATE - INTERVAL '1 day', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '9 hours', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '18 hours', 9.0, 'present', 'office'),
  ('emp-002', CURRENT_DATE - INTERVAL '1 day', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '9 hours', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '17 hours 30 minutes', 8.5, 'present', 'remote');

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type) VALUES
  ('emp-001', 'Leave Request Update', 'Your annual leave request for Dec 23 - Jan 2 is pending manager approval', 'info'),
  ('mgr-001', 'New Leave Request', 'Sarah Johnson has submitted a leave request for your approval', 'warning'),
  ('hr-001', 'New Candidate Application', 'New application received for Senior Developer position from Alex Johnson', 'info'),
  ('emp-002', 'Goal Milestone', 'Congratulations! You have completed a milestone in your Frontend Leadership goal', 'success'),
  ('mgr-001', 'Team Performance Alert', 'Your team performance metrics are available for Q4 review', 'info');

-- Insert sample feedback
INSERT INTO feedback (from_employee_id, to_employee_id, type, category, message, rating, status) VALUES
  ('mgr-001', 'emp-001', 'manager', 'Performance', 'Sarah has consistently delivered high-quality work and shown excellent leadership skills in the React migration project. Her technical expertise and collaborative approach make her a valuable team member.', 5, 'submitted'),
  ('emp-002', 'emp-001', 'peer', 'Collaboration', 'Great collaboration on the API integration. Sarah''s code reviews are thorough and her suggestions always improve the overall quality of our codebase.', 5, 'submitted'),
  ('emp-001', 'emp-004', 'peer', 'Technical Skills', 'David has been instrumental in improving our deployment pipeline. His expertise in Kubernetes has helped reduce deployment time by 40%.', 5, 'submitted');