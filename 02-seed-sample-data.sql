-- Insert sample employees
INSERT INTO employees (first_name, last_name, email, position, department, salary, hire_date) VALUES
('John', 'Smith', 'john.smith@company.com', 'Software Engineer', 'Engineering', 75000.00, '2023-01-15'),
('Sarah', 'Johnson', 'sarah.johnson@company.com', 'Product Manager', 'Product', 85000.00, '2023-02-01'),
('Mike', 'Davis', 'mike.davis@company.com', 'Designer', 'Design', 65000.00, '2023-03-10'),
('Emily', 'Brown', 'emily.brown@company.com', 'HR Manager', 'Human Resources', 70000.00, '2023-01-20'),
('David', 'Wilson', 'david.wilson@company.com', 'Sales Manager', 'Sales', 80000.00, '2023-02-15'),
('Lisa', 'Garcia', 'lisa.garcia@company.com', 'Marketing Specialist', 'Marketing', 60000.00, '2023-04-01'),
('James', 'Martinez', 'james.martinez@company.com', 'DevOps Engineer', 'Engineering', 78000.00, '2023-03-05'),
('Anna', 'Rodriguez', 'anna.rodriguez@company.com', 'UX Designer', 'Design', 68000.00, '2023-05-15'),
('Robert', 'Lee', 'robert.lee@company.com', 'Finance Manager', 'Finance', 82000.00, '2023-01-10'),
('Jennifer', 'Taylor', 'jennifer.taylor@company.com', 'Content Writer', 'Marketing', 55000.00, '2023-06-01'),
('Michael', 'Anderson', 'michael.anderson@company.com', 'Senior Developer', 'Engineering', 90000.00, '2022-12-01'),
('Jessica', 'Thomas', 'jessica.thomas@company.com', 'Account Manager', 'Sales', 72000.00, '2023-07-15'),
('Christopher', 'Jackson', 'christopher.jackson@company.com', 'Data Analyst', 'Analytics', 67000.00, '2023-08-01'),
('Amanda', 'White', 'amanda.white@company.com', 'Operations Manager', 'Operations', 75000.00, '2023-04-20'),
('Daniel', 'Harris', 'daniel.harris@company.com', 'QA Engineer', 'Engineering', 63000.00, '2023-09-10'),
('Michelle', 'Clark', 'michelle.clark@company.com', 'Social Media Manager', 'Marketing', 58000.00, '2023-10-01'),
('Kevin', 'Lewis', 'kevin.lewis@company.com', 'Business Analyst', 'Business', 71000.00, '2023-05-30'),
('Rachel', 'Walker', 'rachel.walker@company.com', 'Customer Success', 'Support', 62000.00, '2023-11-15'),
('Steven', 'Hall', 'steven.hall@company.com', 'Security Engineer', 'Engineering', 85000.00, '2023-03-25'),
('Nicole', 'Allen', 'nicole.allen@company.com', 'Project Manager', 'Operations', 77000.00, '2023-08-20');

-- Insert sample office bills
INSERT INTO office_bills (bill_type, vendor, amount, bill_date, due_date, status, description) VALUES
('Electricity', 'City Power Company', 2500.00, '2024-12-01', '2024-12-15', 'paid', 'Monthly electricity bill'),
('Internet', 'FastNet ISP', 800.00, '2024-12-01', '2024-12-10', 'paid', 'High-speed internet service'),
('Office Rent', 'Downtown Properties', 15000.00, '2024-12-01', '2024-12-05', 'paid', 'Monthly office rent'),
('Water', 'Municipal Water', 300.00, '2024-12-02', '2024-12-20', 'pending', 'Water and sewage'),
('Phone Service', 'TeleComm Solutions', 450.00, '2024-12-03', '2024-12-18', 'pending', 'Business phone lines'),
('Office Supplies', 'OfficeMax', 1200.00, '2024-12-05', '2024-12-25', 'pending', 'Stationery and supplies'),
('Cleaning Service', 'CleanPro', 600.00, '2024-12-07', '2024-12-22', 'paid', 'Weekly office cleaning'),
('Security System', 'SecureGuard', 350.00, '2024-12-10', '2024-12-30', 'pending', 'Monthly security monitoring'),
('Software Licenses', 'TechSoft Inc', 2800.00, '2024-12-12', '2025-01-12', 'pending', 'Annual software licenses'),
('Equipment Maintenance', 'TechRepair Co', 750.00, '2024-12-15', '2025-01-05', 'pending', 'Computer maintenance');

-- Insert sample guest expenses
INSERT INTO guest_expenses (guest_name, expense_type, amount, expense_date, description, approved_by, status) VALUES
('Client Meeting - ABC Corp', 'Meals', 450.00, '2024-12-01', 'Lunch meeting with potential client', 'Sarah Johnson', 'approved'),
('Conference Visitor', 'Transportation', 120.00, '2024-12-03', 'Taxi fare for conference speaker', 'Mike Davis', 'approved'),
('Investor Presentation', 'Catering', 800.00, '2024-12-05', 'Catering for investor meeting', 'Robert Lee', 'approved'),
('Partner Visit', 'Accommodation', 350.00, '2024-12-07', 'Hotel for visiting partner', 'Emily Brown', 'pending'),
('Training Workshop', 'Materials', 200.00, '2024-12-10', 'Workshop materials for external trainer', 'David Wilson', 'approved'),
('Client Dinner', 'Entertainment', 600.00, '2024-12-12', 'Dinner with major client', 'Sarah Johnson', 'pending'),
('Consultant Visit', 'Transportation', 85.00, '2024-12-14', 'Airport pickup for consultant', 'Lisa Garcia', 'approved'),
('Board Meeting', 'Refreshments', 150.00, '2024-12-16', 'Refreshments for board meeting', 'Robert Lee', 'pending'),
('Vendor Presentation', 'Meals', 320.00, '2024-12-18', 'Lunch with potential vendor', 'Amanda White', 'approved'),
('Guest Speaker', 'Honorarium', 1000.00, '2024-12-20', 'Payment for keynote speaker', 'Emily Brown', 'pending');

-- Insert sample salary payments for December 2024
INSERT INTO salary_payments (employee_id, amount, payment_month, payment_year, payment_date, status, bonus, deductions)
SELECT 
  id,
  salary,
  12,
  2024,
  '2024-12-25',
  CASE WHEN random() > 0.8 THEN 'pending' ELSE 'paid' END,
  CASE WHEN random() > 0.7 THEN salary * 0.1 ELSE 0 END,
  salary * 0.15
FROM employees
WHERE is_active = true;
