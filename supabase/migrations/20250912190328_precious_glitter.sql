/*
  # Complete HRMS Database Schema

  1. New Tables
    - `employees` - Core employee information and profiles
    - `leave_requests` - Employee leave applications and approvals
    - `goals` - Individual employee goals and objectives
    - `candidates` - Job applicants and recruitment pipeline
    - `job_postings` - Open positions and job descriptions
    - `attendance` - Daily attendance and time tracking
    - `notifications` - System notifications and alerts
    - `feedback` - Employee feedback and reviews
    - `performance_reviews` - Formal performance evaluations
    - `training_records` - Employee training and certifications

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
    - Secure data access based on employee hierarchy

  3. Relationships
    - Foreign key constraints for data integrity
    - Proper indexing for performance
    - Cascading updates where appropriate
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Employees table
CREATE TABLE IF NOT EXISTS employees (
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
CREATE TABLE IF NOT EXISTS leave_requests (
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
CREATE TABLE IF NOT EXISTS goals (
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
CREATE TABLE IF NOT EXISTS candidates (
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
CREATE TABLE IF NOT EXISTS job_postings (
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
CREATE TABLE IF NOT EXISTS attendance (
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
CREATE TABLE IF NOT EXISTS notifications (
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
CREATE TABLE IF NOT EXISTS feedback (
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
CREATE TABLE IF NOT EXISTS performance_reviews (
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
CREATE TABLE IF NOT EXISTS training_records (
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
CREATE POLICY "Employees can read own data" ON employees
  FOR SELECT USING (auth.uid()::text = id::text OR role IN ('hr', 'admin'));

CREATE POLICY "Managers can read team data" ON employees
  FOR SELECT USING (
    auth.uid()::text = id::text OR 
    auth.uid()::text = manager_id::text OR 
    role IN ('hr', 'admin')
  );

CREATE POLICY "HR can manage all employees" ON employees
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for leave_requests
CREATE POLICY "Employees can manage own leave requests" ON leave_requests
  FOR ALL USING (auth.uid()::text = employee_id::text);

CREATE POLICY "Managers can approve team leave requests" ON leave_requests
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND (role IN ('hr', 'admin') OR id = (
        SELECT manager_id FROM employees WHERE id = leave_requests.employee_id
      ))
    )
  );

-- RLS Policies for goals
CREATE POLICY "Employees can manage own goals" ON goals
  FOR ALL USING (auth.uid()::text = employee_id::text);

CREATE POLICY "Managers can view team goals" ON goals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND (role IN ('hr', 'admin') OR id = (
        SELECT manager_id FROM employees WHERE id = goals.employee_id
      ))
    )
  );

-- RLS Policies for candidates
CREATE POLICY "HR and recruiters can manage candidates" ON candidates
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for job_postings
CREATE POLICY "HR can manage job postings" ON job_postings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

CREATE POLICY "All employees can view active job postings" ON job_postings
  FOR SELECT USING (status = 'active');

-- RLS Policies for attendance
CREATE POLICY "Employees can manage own attendance" ON attendance
  FOR ALL USING (auth.uid()::text = employee_id::text);

CREATE POLICY "Managers can view team attendance" ON attendance
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND (role IN ('hr', 'admin') OR id = (
        SELECT manager_id FROM employees WHERE id = attendance.employee_id
      ))
    )
  );

-- RLS Policies for notifications
CREATE POLICY "Users can manage own notifications" ON notifications
  FOR ALL USING (auth.uid()::text = user_id::text);

-- RLS Policies for feedback
CREATE POLICY "Users can manage feedback they give or receive" ON feedback
  FOR ALL USING (
    auth.uid()::text = from_employee_id::text OR 
    auth.uid()::text = to_employee_id::text
  );

-- RLS Policies for performance_reviews
CREATE POLICY "Employees can view own reviews" ON performance_reviews
  FOR SELECT USING (
    auth.uid()::text = employee_id::text OR 
    auth.uid()::text = reviewer_id::text
  );

CREATE POLICY "Managers and HR can manage reviews" ON performance_reviews
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND (role IN ('hr', 'admin') OR id = (
        SELECT manager_id FROM employees WHERE id = performance_reviews.employee_id
      ))
    )
  );

-- RLS Policies for training_records
CREATE POLICY "Employees can view own training" ON training_records
  FOR SELECT USING (auth.uid()::text = employee_id::text);

CREATE POLICY "HR can manage all training records" ON training_records
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_employees_manager_id ON employees(manager_id);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_role ON employees(role);
CREATE INDEX IF NOT EXISTS idx_leave_requests_employee_id ON leave_requests(employee_id);
CREATE INDEX IF NOT EXISTS idx_leave_requests_status ON leave_requests(status);
CREATE INDEX IF NOT EXISTS idx_goals_employee_id ON goals(employee_id);
CREATE INDEX IF NOT EXISTS idx_goals_status ON goals(status);
CREATE INDEX IF NOT EXISTS idx_candidates_status ON candidates(status);
CREATE INDEX IF NOT EXISTS idx_candidates_position ON candidates(position);
CREATE INDEX IF NOT EXISTS idx_attendance_employee_id ON attendance(employee_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_from_employee ON feedback(from_employee_id);
CREATE INDEX IF NOT EXISTS idx_feedback_to_employee ON feedback(to_employee_id);

-- Insert sample data for testing
INSERT INTO employees (id, email, first_name, last_name, position, department, role, location, hire_date) VALUES
  ('emp-001', 'sarah.johnson@company.com', 'Sarah', 'Johnson', 'Senior Software Engineer', 'Engineering', 'employee', 'San Francisco, CA', '2022-03-15'),
  ('mgr-001', 'michael.chen@company.com', 'Michael', 'Chen', 'Engineering Manager', 'Engineering', 'manager', 'San Francisco, CA', '2020-02-14'),
  ('hr-001', 'emily.rodriguez@company.com', 'Emily', 'Rodriguez', 'HR Director', 'Human Resources', 'hr', 'San Francisco, CA', '2019-03-20'),
  ('emp-002', 'alex.chen@company.com', 'Alex', 'Chen', 'Full Stack Developer', 'Engineering', 'employee', 'Seattle, WA', '2021-08-22'),
  ('emp-003', 'maria.rodriguez@company.com', 'Maria', 'Rodriguez', 'UI/UX Designer', 'Design', 'employee', 'Austin, TX', '2023-01-10'),
  ('emp-004', 'david.kim@company.com', 'David', 'Kim', 'DevOps Engineer', 'Engineering', 'employee', 'Remote', '2022-11-03')
ON CONFLICT (email) DO NOTHING;

-- Update manager relationships
UPDATE employees SET manager_id = 'mgr-001' WHERE id IN ('emp-001', 'emp-002', 'emp-004');
UPDATE employees SET manager_id = 'hr-001' WHERE id = 'mgr-001';

-- Insert sample leave requests
INSERT INTO leave_requests (employee_id, type, start_date, end_date, days, reason, status) VALUES
  ('emp-001', 'annual', '2024-12-23', '2025-01-02', 7, 'Christmas and New Year vacation', 'pending'),
  ('emp-002', 'sick', '2024-12-16', '2024-12-17', 2, 'Medical appointment', 'approved'),
  ('emp-003', 'personal', '2024-12-20', '2024-12-20', 1, 'Personal matters', 'pending')
ON CONFLICT DO NOTHING;

-- Insert sample goals
INSERT INTO goals (employee_id, title, description, category, priority, progress, status, start_date, due_date) VALUES
  ('emp-001', 'Complete React Native Migration', 'Migrate legacy mobile app components to React Native', 'technical', 'high', 85, 'in_progress', '2024-10-01', '2024-12-15'),
  ('emp-001', 'AWS Solutions Architect Certification', 'Study and pass the AWS SAA-C03 certification exam', 'learning', 'medium', 60, 'in_progress', '2024-11-01', '2025-01-30'),
  ('emp-002', 'Lead Frontend Team Project', 'Take leadership role in upcoming UI redesign project', 'leadership', 'high', 40, 'in_progress', '2024-12-01', '2025-03-31')
ON CONFLICT DO NOTHING;

-- Insert sample candidates
INSERT INTO candidates (name, email, phone, position, location, experience_years, skills, status, stage, match_score, applied_date) VALUES
  ('Alex Johnson', 'alex.johnson@email.com', '+1 (555) 123-4567', 'Senior Full Stack Developer', 'San Francisco, CA', 6, ARRAY['React', 'Node.js', 'PostgreSQL', 'AWS'], 'interview', 'Technical Interview', 92, '2024-12-10'),
  ('Sarah Chen', 'sarah.chen@email.com', '+1 (555) 234-5678', 'Product Manager', 'Seattle, WA', 8, ARRAY['Product Strategy', 'Agile', 'Analytics'], 'screening', 'Resume Review', 88, '2024-12-08'),
  ('Michael Rodriguez', 'michael.rodriguez@email.com', '+1 (555) 345-6789', 'Senior Full Stack Developer', 'Austin, TX', 5, ARRAY['Vue.js', 'Python', 'Docker'], 'screening', 'Phone Screening', 85, '2024-12-07')
ON CONFLICT DO NOTHING;

-- Insert sample attendance records
INSERT INTO attendance (employee_id, date, check_in, check_out, total_hours, status, location) VALUES
  ('emp-001', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours', NULL, NULL, 'present', 'office'),
  ('emp-002', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours 15 minutes', NULL, NULL, 'present', 'remote'),
  ('emp-003', CURRENT_DATE, CURRENT_DATE + INTERVAL '8 hours 45 minutes', NULL, NULL, 'present', 'office')
ON CONFLICT (employee_id, date) DO NOTHING;

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type) VALUES
  ('emp-001', 'Leave Request Update', 'Your annual leave request has been approved', 'success'),
  ('mgr-001', 'New Leave Request', 'Sarah Johnson has submitted a leave request for your approval', 'info'),
  ('hr-001', 'New Candidate Application', 'New application received for Senior Developer position', 'info')
ON CONFLICT DO NOTHING;