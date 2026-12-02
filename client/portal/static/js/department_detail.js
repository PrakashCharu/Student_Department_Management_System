
document.addEventListener('DOMContentLoaded', loadDepartmentDetails);

async function loadDepartmentDetails() {

    const message = document.getElementById('detail-message');

    message.textContent = 'Loading department information...';

    try {

        const response = await fetch(
            `${API_BASE_URL}/departments/${DEPARTMENT_ID}/`
        );

        if (!response.ok) {
            throw new Error('Unable to retrieve department details.');
        }

        const department = await response.json();

        document.getElementById('detail-department-name').textContent =
            department.department_name;

        document.getElementById('detail-department-code').textContent =
            department.department_code;

        document.getElementById('detail-name').textContent =
            department.department_name;

        document.getElementById('detail-code').textContent =
            department.department_code;

        document.getElementById('detail-hod').textContent =
            department.hod_name;

        document.getElementById('detail-email').textContent =
            department.email;

        document.getElementById('detail-contact').textContent =
            department.contact_number;

        document.getElementById('detail-established').textContent =
            department.established_date;

        document.getElementById('detail-description').textContent =
            department.description || 'No description provided';

        document.getElementById('detail-students').textContent =
            department.student_count ?? 0;

        const status = document.getElementById('detail-status');

        status.textContent = department.is_active ? 'Active' : 'Inactive';

        status.className = department.is_active
            ? 'status-badge active-status'
            : 'status-badge inactive-status';

        document.getElementById('edit-detail-button')
            .addEventListener('click', function () {
                window.location.href =
                    `/departments/edit/${DEPARTMENT_ID}/`;
            });

        message.textContent = '';

    } catch (error) {

        console.error('Department details error:', error);

        message.textContent =
            'Unable to load department details. Please try again.';

        message.className = 'form-message error';
    }
}
