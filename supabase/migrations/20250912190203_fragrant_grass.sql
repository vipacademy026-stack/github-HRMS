/*
  # HRMS 2030 Database Schema

  1. New Tables
    - `employees` - Employee master data with roles and hierarchy
    - `leave_requests` - Leave applications and approvals
    - `goals` - Employee goals and objectives tracking
    - `candidates` - Job applicants and recruitment pipeline
    - `job_postings` - Open positions and job descriptions
    - `attendance` - Daily attendance and time tracking
    - `notifications` - System notifications and alerts
    - `feedback` - Peer feedback and performance reviews

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
    - Secure employee data access

  3. Real-time Features
    - Enable real-time subscriptions for live updates
    - Optimized for dashboard notifications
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
  experience_years integer NOT NULL DEFAULT 0,
  skills text[] DEFAULT '{}',
  education text,
  status text DEFAULT 'new' CHECK (status IN ('new', 'screening', 'interview', 'offer', 'hired', 'rejected')),
  stage text NOT NULL,
  match_score integer DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  salary_expectation text,
  availability text,
  source text,
  resume_url text,
  applied_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Job postings table
CREATE TABLE IF NOT EXISTS job_postings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  department text NOT NULL,
  location text NOT NULL,
  type text NOT NULL CHECK (type IN ('full_time', 'part_time', 'contract', 'internship')),
  salary_min integer,
  salary_max integer,
  description text NOT NULL,
  requirements text[] DEFAULT '{}',
  status text DEFAULT 'draft' CHECK (status IN ('active', 'draft', 'closed', 'on_hold')),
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
  total_hours decimal(4,2),
  status text NOT NULL CHECK (status IN ('present', 'absent', 'late', 'half_day')),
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
  type text NOT NULL CHECK (type IN ('peer', 'performance', 'project', 'recognition')),
  category text NOT NULL,
  message text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5),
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

-- RLS Policies for employees
CREATE POLICY "Employees can read own data"
  ON employees
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "HR can read all employee data"
  ON employees
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

CREATE POLICY "Managers can read team data"
  ON employees
  FOR SELECT
  TO authenticated
  USING (
    manager_id::text = auth.uid()::text OR
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('manager', 'hr', 'admin')
    )
  );

-- RLS Policies for leave_requests
CREATE POLICY "Employees can read own leave requests"
  ON leave_requests
  FOR SELECT
  TO authenticated
  USING (employee_id::text = auth.uid()::text);

CREATE POLICY "Employees can create own leave requests"
  ON leave_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (employee_id::text = auth.uid()::text);

CREATE POLICY "Managers can read team leave requests"
  ON leave_requests
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE employees.id = leave_requests.employee_id 
      AND employees.manager_id::text = auth.uid()::text
    ) OR
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

CREATE POLICY "Managers can update team leave requests"
  ON leave_requests
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE employees.id = leave_requests.employee_id 
      AND employees.manager_id::text = auth.uid()::text
    ) OR
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for goals
CREATE POLICY "Employees can manage own goals"
  ON goals
  FOR ALL
  TO authenticated
  USING (employee_id::text = auth.uid()::text);

CREATE POLICY "Managers can read team goals"
  ON goals
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE employees.id = goals.employee_id 
      AND employees.manager_id::text = auth.uid()::text
    ) OR
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for candidates (HR only)
CREATE POLICY "HR can manage candidates"
  ON candidates
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for job_postings (HR only)
CREATE POLICY "HR can manage job postings"
  ON job_postings
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for attendance
CREATE POLICY "Employees can manage own attendance"
  ON attendance
  FOR ALL
  TO authenticated
  USING (employee_id::text = auth.uid()::text);

CREATE POLICY "Managers can read team attendance"
  ON attendance
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees 
      WHERE employees.id = attendance.employee_id 
      AND employees.manager_id::text = auth.uid()::text
    ) OR
    EXISTS (
      SELECT 1 FROM employees 
      WHERE id::text = auth.uid()::text 
      AND role IN ('hr', 'admin')
    )
  );

-- RLS Policies for notifications
CREATE POLICY "Users can read own notifications"
  ON notifications
  FOR SELECT
  TO authenticated
  USING (user_id::text = auth.uid()::text);

CREATE POLICY "Users can update own notifications"
  ON notifications
  FOR UPDATE
  TO authenticated
  USING (user_id::text = auth.uid()::text);

-- RLS Policies for feedback
CREATE POLICY "Users can read feedback involving them"
  ON feedback
  FOR SELECT
  TO authenticated
  USING (
    from_employee_id::text = auth.uid()::text OR 
    to_employee_id::text = auth.uid()::text
  );

CREATE POLICY "Users can create feedback"
  ON feedback
  FOR INSERT
  TO authenticated
  WITH CHECK (from_employee_id::text = auth.uid()::text);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_employees_manager_id ON employees(manager_id);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_role ON employees(role);
CREATE INDEX IF NOT EXISTS idx_leave_requests_employee_id ON leave_requests(employee_id);
CREATE INDEX IF NOT EXISTS idx_leave_requests_status ON leave_requests(status);
CREATE INDEX IF NOT EXISTS idx_goals_employee_id ON goals(employee_id);
CREATE INDEX IF NOT EXISTS idx_goals_status ON goals(status);
CREATE INDEX IF NOT EXISTS idx_candidates_status ON candidates(status);
CREATE INDEX IF NOT EXISTS idx_candidates_position ON candidates(position);
CREATE INDEX IF NOT EXISTS idx_attendance_employee_date ON attendance(employee_id, date);
CREATE INDEX IF NOT EXISTS idx_notifications_user_read ON notifications(user_id, read);
CREATE INDEX IF NOT EXISTS idx_feedback_employees ON feedback(from_employee_id, to_employee_id);

-- Insert sample data
INSERT INTO employees (id, email, first_name, last_name, position, department, role, hire_date, location, phone) VALUES
  ('emp-001', 'sarah.johnson@company.com', 'Sarah', 'Johnson', 'Senior Software Engineer', 'Engineering', 'employee', '2022-03-15', 'San Francisco, CA', '+1 (555) 123-4567'),
  ('mgr-001', 'michael.chen@company.com', 'Michael', 'Chen', 'Engineering Manager', 'Engineering', 'manager', '2020-02-14', 'San Francisco, CA', '+1 (555) 678-9012'),
  ('hr-001', 'emily.rodriguez@company.com', 'Emily', 'Rodriguez', 'HR Director', 'Human Resources', 'hr', '2019-03-20', 'San Francisco, CA', '+1 (555) 789-0123')
ON CONFLICT (email) DO NOTHING;

-- Update manager relationships
UPDATE employees SET manager_id = 'mgr-001' WHERE id = 'emp-001';

-- Insert sample candidates
INSERT INTO candidates (name, email, phone, position, location, experience_years, skills, education, status, stage, match_score, applied_date, salary_expectation, availability, source) VALUES
  ('Alex Johnson', 'alex.johnson@email.com', '+1 (555) 123-4567', 'Senior Full Stack Developer', 'San Francisco, CA', 6, ARRAY['React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript'], 'BS Computer Science - Stanford University', 'interview', 'Technical Interview', 92, '2024-12-10', '$120,000 - $150,000', 'Immediate', 'LinkedIn'),
  ('Sarah Chen', 'sarah.chen@email.com', '+1 (555) 234-5678', 'Product Manager', 'Seattle, WA', 8, ARRAY['Product Strategy', 'Agile', 'Analytics', 'Leadership', 'SQL'], 'MBA - University of Washington', 'screening', 'Resume Review', 88, '2024-12-08', '$100,000 - $130,000', '2 weeks notice', 'Company Website'),
  ('Michael Rodriguez', 'michael.rodriguez@email.com', '+1 (555) 345-6789', 'Senior Full Stack Developer', 'Austin, TX', 5, ARRAY['Vue.js', 'Python', 'Docker', 'GCP', 'MongoDB'], 'BS Software Engineering - UT Austin', 'screening', 'Phone Screening', 85, '2024-12-07', '$110,000 - $140,000', '1 month notice', 'Indeed')
ON CONFLICT DO NOTHING;

-- Insert sample job postings
INSERT INTO job_postings (title, department, location, type, salary_min, salary_max, description, requirements, status, created_by) VALUES
  ('Senior Full Stack Developer', 'Engineering', 'San Francisco, CA', 'full_time', 120000, 150000, 'We are looking for a senior full-stack developer to join our growing team...', ARRAY['React', 'Node.js', 'PostgreSQL', '5+ years experience'], 'active', 'hr-001'),
  ('Product Manager', 'Product', 'Remote', 'full_time', 100000, 130000, 'Join our product team to drive innovation and user experience...', ARRAY['Product Strategy', 'Agile', 'Analytics', '3+ years experience'], 'active', 'hr-001')
ON CONFLICT DO NOTHING;

-- Insert sample goals
INSERT INTO goals (employee_id, title, description, category, priority, progress, status, start_date, due_date) VALUES
  ('emp-001', 'Complete React Native Migration', 'Migrate all legacy mobile app components to React Native architecture', 'technical', 'high', 85, 'in_progress', '2024-09-01', '2024-12-15'),
  ('emp-001', 'AWS Solutions Architect Certification', 'Study for and pass the AWS SAA-C03 certification', 'learning', 'medium', 60, 'in_progress', '2024-10-01', '2025-01-30')
ON CONFLICT DO NOTHING;

-- Insert sample leave requests
INSERT INTO leave_requests (employee_id, type, start_date, end_date, days, reason, status) VALUES
  ('emp-001', 'annual', '2024-12-23', '2025-01-02', 7, 'Christmas and New Year vacation with family', 'pending'),
  ('emp-001', 'sick', '2024-11-08', '2024-11-09', 2, 'Flu symptoms and recovery', 'approved')
ON CONFLICT DO NOTHING;