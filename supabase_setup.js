// supabase_setup.js

// Instructions:
// 1. Install the Supabase client library: npm install @supabase/supabase-js
// 2. Replace 'YOUR_SUPABASE_URL' and 'YOUR_SUPABASE_ANON_KEY' with your actual Supabase project URL and API key.
// 3. Run this script using Node.js: node supabase_setup.js




import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://frdokxpiyurdbbyegrly.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZyZG9reHBpeXVyZGJieWVncmx5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDIwNjMxNDcsImV4cCI6MjA1NzYzOTE0N30.3lgCSOwpYo6RabJ09Cd2Fen5u1rjVSn8a9IT9dyZC48';
const supabase = createClient(supabaseUrl, supabaseKey);

async function setupSupabase() {
  try {
    // Create staffs table
    const { data: staffsData, error: staffsError } = await supabase.from('staffs').insert([
      { email: 'john.doe@gmail.com', name: 'John Doe', designation: 'Professor' },
    ]);

    if (staffsError) {
      console.error('Error creating staffs table:', staffsError);
    } else {
      console.log('Staffs table created successfully:', staffsData);
    }

    // Create students table
    const { data: studentsData, error: studentsError } = await supabase.from('students').insert([
      { email: 'jane.smith@kiit.ac.in', name: 'Jane Smith', course: 'B.Tech CSE', year: '2nd' },
    ]);

    if (studentsError) {
      console.error('Error creating students table:', studentsError);
    } else {
      console.log('Students table created successfully:', studentsData);
    }
  } catch (error) {
    console.error('An error occurred:', error);
  }
}

setupSupabase();
