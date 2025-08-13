-- Update employees table to link with Supabase auth users
-- Add RLS policies for security

-- Enable RLS on employees table
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own employee record
CREATE POLICY "Users can view own employee record" ON employees
    FOR SELECT USING (auth.uid() = id);

-- Policy: Admins can view all employee records
CREATE POLICY "Admins can view all employee records" ON employees
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM employees 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Policy: Only admins can insert new employees
CREATE POLICY "Only admins can insert employees" ON employees
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM employees 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Policy: Only admins can update employee records
CREATE POLICY "Only admins can update employees" ON employees
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM employees 
            WHERE id = auth.uid() AND is_admin = true
        )
    );

-- Update existing demo users to have proper auth IDs (you'll need to create these users in Supabase Auth first)
-- This is just for reference - in production, users would sign up normally
