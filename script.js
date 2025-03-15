document.addEventListener('DOMContentLoaded', function () {
const supabaseUrl = 'https://frdokxpiyurdbbyegrly.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZyZG9reHBpeXVyZGJieWVncmx5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDIwNjMxNDcsImV4cCI6MjA1NzYzOTE0N30.3lgCSOwpYo6RabJ09Cd2Fen5u1rjVSn8a9IT9dyZC48';
    const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const email = emailInput.value;
        const password = passwordInput.value;

        let userType = '';
        if (email.endsWith('@gmail.com')) {
            userType = 'staffs';
        } else if (email.endsWith('@kiit.ac.in')) {
            userType = 'students';
        } else {
            alert('Invalid email domain. Please use @gmail.com for staff or @kiit.ac.in for students.');
            return;
        }

        // Fetch data from Supabase
        const { data: users, error } = await supabase
            .from(userType)
            .select('*')
            .eq('email', email)
            .eq('password', password);

        if (error) {
            console.error('Error fetching data:', error);
            alert('Error fetching data. Please try again.');
            return;
        }

        if (users && users.length > 0) {
            // Store data in local storage
            localStorage.setItem('userData', JSON.stringify(users[0]));
            if (userType === 'staffs') {
                window.location.href = 'staff_dashboard.html';
            } else {
                window.location.href = 'student_dashboard.html';
            }
        } else {
            alert('Invalid credentials.');
        }
    });
});
