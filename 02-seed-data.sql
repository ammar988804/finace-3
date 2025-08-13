-- Insert sample employees (including admin users)
INSERT INTO employees (email, first_name, last_name, position, department, monthly_salary, is_admin, hire_date) VALUES
('admin@company.com', 'John', 'Smith', 'Finance Manager', 'Finance', 8500.00, TRUE, '2023-01-15'),
('hr@company.com', 'Sarah', 'Johnson', 'HR Director', 'Human Resources', 7800.00, TRUE, '2023-02-01'),
('alice.brown@company.com', 'Alice', 'Brown', 'Software Engineer', 'Engineering', 6500.00, FALSE, '2023-03-10'),
('bob.wilson@company.com', 'Bob', 'Wilson', 'Marketing Specialist', 'Marketing', 5200.00, FALSE, '2023-04-05'),
('carol.davis@company.com', 'Carol', 'Davis', 'Sales Representative', 'Sales', 4800.00, FALSE, '2023-05-20'),
('david.miller@company.com', 'David', 'Miller', 'DevOps Engineer', 'Engineering', 7200.00, FALSE, '2023-06-15'),
('emma.garcia@company.com', 'Emma', 'Garcia', 'UX Designer', 'Design', 5800.00, FALSE, '2023-07-01'),
('frank.rodriguez@company.com', 'Frank', 'Rodriguez', 'Account Manager', 'Sales', 5500.00, FALSE, '2023-08-10'),
('grace.lee@company.com', 'Grace', 'Lee', 'Content Writer', 'Marketing', 4200.00, FALSE, '2023-09-05'),
('henry.taylor@company.com', 'Henry', 'Taylor', 'Quality Assurance', 'Engineering', 5000.00, FALSE, '2023-10-12'),
('iris.anderson@company.com', 'Iris', 'Anderson', 'Business Analyst', 'Operations', 6000.00, FALSE, '2023-11-08'),
('jack.thomas@company.com', 'Jack', 'Thomas', 'Customer Support', 'Support', 3800.00, FALSE, '2023-12-01'),
('kate.jackson@company.com', 'Kate', 'Jackson', 'Project Manager', 'Operations', 6800.00, FALSE, '2024-01-15'),
('liam.white@company.com', 'Liam', 'White', 'Data Analyst', 'Analytics', 5600.00, FALSE, '2024-02-20'),
('mia.harris@company.com', 'Mia', 'Harris', 'Graphic Designer', 'Design', 4900.00, FALSE, '2024-03-10');

-- Insert sample office bills
INSERT INTO office_bills (bill_type, vendor_name, amount, bill_date, due_date, status, description) VALUES
('Rent', 'Property Management Co.', 12000.00, '2024-12-01', '2024-12-15', 'paid', 'Monthly office rent'),
('Utilities', 'City Electric Company', 850.00, '2024-12-01', '2024-12-20', 'paid', 'Electricity bill for November'),
('Internet', 'FastNet ISP', 299.99, '2024-12-01', '2024-12-10', 'paid', 'High-speed internet service'),
('Office Supplies', 'Office Depot', 425.50, '2024-12-05', '2024-12-25', 'pending', 'Stationery and printer supplies'),
('Cleaning Service', 'CleanPro Services', 600.00, '2024-12-01', '2024-12-15', 'paid', 'Monthly office cleaning'),
('Phone Service', 'TelecomPlus', 180.00, '2024-12-01', '2024-12-18', 'pending', 'Business phone lines'),
('Software License', 'Microsoft', 2400.00, '2024-12-01', '2024-12-30', 'pending', 'Office 365 annual subscription'),
('Security System', 'SecureGuard', 320.00, '2024-12-01', '2024-12-12', 'paid', 'Monthly security monitoring');

-- Insert sample guest expenses
INSERT INTO guest_expenses (guest_name, expense_type, amount, expense_date, description) VALUES
('Client Meeting - ABC Corp', 'Meals', 285.50, '2024-12-02', 'Business lunch with potential client'),
('Conference Speaker', 'Accommodation', 450.00, '2024-12-05', 'Hotel stay for keynote speaker'),
('Vendor Visit', 'Transport', 125.00, '2024-12-08', 'Taxi fare for vendor meeting'),
('Board Meeting', 'Meals', 680.00, '2024-12-10', 'Catered lunch for board meeting'),
('Training Workshop', 'Accommodation', 320.00, '2024-12-12', 'Hotel for external trainer'),
('Client Presentation', 'Meals', 195.75, '2024-12-15', 'Dinner with client after presentation'),
('Partnership Meeting', 'Transport', 89.50, '2024-12-18', 'Uber for partner meeting'),
('Holiday Party Guests', 'Entertainment', 1200.00, '2024-12-20', 'Catering for company holiday party');

-- Insert sample salary payments for current month
INSERT INTO salary_payments (employee_id, amount, payment_month, payment_year, payment_date, status)
SELECT 
  id,
  monthly_salary,
  12,
  2024,
  '2024-12-25',
  'paid'
FROM employees 
WHERE is_active = TRUE;
