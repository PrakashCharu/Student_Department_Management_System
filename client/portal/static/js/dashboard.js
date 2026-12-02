
async function loadDashboard() {
    const message = document.getElementById('dashboard-message');

    try {
        const response = await fetch(`${API_BASE_URL}/dashboard/summary/`);

        if (!response.ok) {
            throw new Error('Unable to load dashboard information.');
        }

        const data = await response.json();

        document.getElementById('total-students').textContent =
            data.students.total;

        document.getElementById('total-departments').textContent =
            data.departments.total;

        document.getElementById('active-students').textContent =
            data.students.active;

        document.getElementById('graduated-students').textContent =
            data.students.graduated;

        message.textContent = 'Dashboard information loaded successfully.';

    } catch (error) {
        message.textContent =
            'Could not load dashboard information. Please check the backend server.';
        console.error(error);
    }
}

document.addEventListener('DOMContentLoaded', loadDashboard);
