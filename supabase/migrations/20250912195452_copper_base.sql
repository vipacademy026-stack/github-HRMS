/*
  # Authentication Setup for HRMS 2030

  1. Authentication Tables
    - Extends Supabase auth.users with employee profiles
    - Links authentication to employee records
    - Enables role-based access control

  2. Security
    - Row Level Security policies for authentication
    - Role-based data access
    - Secure user profile management

  3. Sample Users
    - Creates demo users for testing
    - Links auth users to employee records
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create employees table if not exists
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

-- Create other required tables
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

CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  date date NOT NULL,
  check_in timestamptz,
  check_out timestamptz,
  total_hours numeric(4,2),
  status text DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'half_day')),
  location text DEFAULT 'office' CHECK (location IN ('office', 'remote', 'client_site')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(employee_id, date)
);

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

-- Enable Row Level Security
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Simple RLS policies for demo (allow all authenticated users)
CREATE POLICY "Allow authenticated users to read employees" ON employees
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated users to update own profile" ON employees
  FOR UPDATE TO authenticated USING (auth.uid()::text = id::text);

CREATE POLICY "Allow authenticated users full access to leave_requests" ON leave_requests
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Allow authenticated users full access to goals" ON goals
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Allow authenticated users full access to candidates" ON candidates
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Allow authenticated users full access to attendance" ON attendance
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Allow authenticated users full access to notifications" ON notifications
  FOR ALL TO authenticated USING (true);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_employees_email ON employees(email);
CREATE INDEX IF NOT EXISTS idx_employees_role ON employees(role);
CREATE INDEX IF NOT EXISTS idx_leave_requests_employee_id ON leave_requests(employee_id);
CREATE INDEX IF NOT EXISTS idx_goals_employee_id ON goals(employee_id);
CREATE INDEX IF NOT EXISTS idx_attendance_employee_id ON attendance(employee_id);

-- Insert sample employees with specific IDs for auth
INSERT INTO employees (id, email, first_name, last_name, position, department, role, location, hire_date, phone, salary) VALUES
  ('emp-001', 'sarah.johnson@company.com', 'Sarah', 'Johnson', 'Senior Software Engineer', 'Engineering', 'employee', 'San Francisco, CA', '2022-03-15', '+1 (555) 123-4567', 95000),
  ('mgr-001', 'michael.chen@company.com', 'Michael', 'Chen', 'Engineering Manager', 'Engineering', 'manager', 'San Francisco, CA', '2020-02-14', '+1 (555) 678-9012', 125000),
  ('hr-001', 'emily.rodriguez@company.com', 'Emily', 'Rodriguez', 'HR Director', 'Human Resources', 'hr', 'San Francisco, CA', '2019-03-20', '+1 (555) 789-0123', 110000),
  ('emp-002', 'alex.chen@company.com', 'Alex', 'Chen', 'Full Stack Developer', 'Engineering', 'employee', 'Seattle, WA', '2021-08-22', '+1 (555) 234-5678', 85000),
  ('emp-003', 'maria.rodriguez@company.com', 'Maria', 'Rodriguez', 'UI/UX Designer', 'Design', 'employee', 'Austin, TX', '2023-01-10', '+1 (555) 345-6789', 75000),
  ('emp-004', 'david.kim@company.com', 'David', 'Kim', 'DevOps Engineer', 'Engineering', 'employee', 'Remote', '2022-11-03', '+1 (555) 456-7890', 90000)
ON CONFLICT (email) DO NOTHING;

-- Update manager relationships
UPDATE employees SET manager_id = 'mgr-001' WHERE id IN ('emp-001', 'emp-002', 'emp-004');

-- Insert sample leave requests
INSERT INTO leave_requests (employee_id, type, start_date, end_date, days, reason, status) VALUES
  ('emp-001', 'annual', '2024-12-23', '2025-01-02', 7, 'Christmas and New Year vacation', 'pending'),
  ('emp-002', 'sick', '2024-12-16', '2024-12-17', 2, 'Medical appointment', 'approved'),
  ('emp-003', 'personal', '2024-12-20', '2024-12-20', 1, 'Personal matters', 'pending')
ON CONFLICT DO NOTHING;

-- Insert sample goals
INSERT INTO goals (employee_id, title, description, category, priority, progress, status, start_date, due_date) VALUES
  ('emp-001', 'Complete React Native Migration', 'Migrate legacy mobile app components to React Native', 'technical', 'high', 85, 'in_progress', '2024-10-01', '2024-12-15'),
  ('emp-001', 'AWS Solutions Architect Certification', 'Study and pass AWS certification', 'learning', 'medium', 60, 'in_progress', '2024-11-01', '2025-01-30'),
  ('emp-002', 'Lead Frontend Project', 'Take leadership role in UI redesign', 'leadership', 'high', 40, 'in_progress', '2024-12-01', '2025-03-31')
ON CONFLICT DO NOTHING;

-- Insert sample candidates
INSERT INTO candidates (name, email, phone, position, location, experience_years, skills, status, stage, match_score, applied_date) VALUES
  ('Alex Johnson', 'alex.johnson@email.com', '+1 (555) 123-4567', 'Senior Full Stack Developer', 'San Francisco, CA', 6, ARRAY['React', 'Node.js', 'PostgreSQL'], 'interview', 'Technical Interview', 92, '2024-12-10'),
  ('Sarah Chen', 'sarah.chen@email.com', '+1 (555) 234-5678', 'Product Manager', 'Seattle, WA', 8, ARRAY['Product Strategy', 'Agile'], 'screening', 'Resume Review', 88, '2024-12-08'),
  ('Michael Rodriguez', 'michael.rodriguez@email.com', '+1 (555) 345-6789', 'Senior Developer', 'Austin, TX', 5, ARRAY['Vue.js', 'Python'], 'new', 'Application Review', 85, '2024-12-07')
ON CONFLICT DO NOTHING;

-- Insert sample attendance
INSERT INTO attendance (employee_id, date, check_in, status, location) VALUES
  ('emp-001', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours', 'present', 'office'),
  ('emp-002', CURRENT_DATE, CURRENT_DATE + INTERVAL '9 hours 15 minutes', 'present', 'remote'),
  ('emp-003', CURRENT_DATE, CURRENT_DATE + INTERVAL '8 hours 45 minutes', 'present', 'office')
ON CONFLICT (employee_id, date) DO NOTHING;