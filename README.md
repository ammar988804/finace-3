# Finance Dashboard

A comprehensive finance dashboard for tracking employees, salaries, office bills, and expenses built with Next.js and Supabase.

## Features

- **Employee Management**: Track 20-40 employees with detailed profiles, positions, and salary information
- **Salary Processing**: Monthly salary payments with filtering and tracking
- **Office Bills**: Monitor and manage office expenses with priority levels and due dates
- **Unwanted Expenses**: Track unexpected costs with categorization and department assignment
- **Interactive Charts**: Visual data representation using Recharts
- **Dark Theme**: Professional dark mode interface
- **Responsive Design**: Mobile-first responsive layout

## Deployment on Vercel

### Prerequisites

1. A Supabase project with the required database schema
2. A Vercel account

### Environment Variables

Set the following environment variables in your Vercel project settings:

\`\`\`
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### Database Setup

Run the following SQL scripts in your Supabase SQL editor:

1. `scripts/01-create-tables.sql` - Creates the database schema
2. `scripts/02-seed-sample-data.sql` - Populates with sample data

### Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set the environment variables in Project Settings
3. Deploy the project

### Demo Credentials

Use these credentials to access the dashboard:

- **Admin**: admin@company.com / admin123
- **Manager**: manager@company.com / manager123  
- **Employee**: employee@company.com / employee123

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with shadcn/ui components
- **Charts**: Recharts
- **Authentication**: Custom demo authentication
- **Deployment**: Vercel

## Local Development

\`\`\`bash
npm install
npm run dev
\`\`\`

Visit `http://localhost:3000` to access the dashboard.
