
const departmentForm = document.getElementById('department-form');
const formMessage = document.getElementById('department-form-message');


// Get today's date in YYYY-MM-DD format
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split('T')[0];

document.getElementById('established_date').max = localToday;


// Load existing department when editing
async function loadDepartmentForEdit() {
    if (!DEPARTMENT_ID) {
        return;
    }

    document.getElementById('form-heading').textContent =
        'Edit Department';

    try {
        const response = await fetch(
            `${API_BASE_URL}/departments/${DEPARTMENT_ID}/`
        );

        if (!response.ok) {
            throw new Error('Could not retrieve department details.');
        }

        const department = await response.json();

        Object.keys(department).forEach(key => {
            const field = document.getElementById(key);

            if (field) {
                field.value = department[key] ?? '';
            }
        });

        document.querySelector(
            '#department-form button[type="submit"]'
        ).textContent = 'Update Department';

    } catch (error) {
        formMessage.textContent = error.message;
    }
}


// Submit department form
departmentForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    formMessage.textContent = 'Saving department...';

    const departmentData = {
        department_name: document.getElementById('department_name').value.trim(),
        department_code: document.getElementById('department_code').value.trim(),
        hod_name: document.getElementById('hod_name').value.trim(),
        email: document.getElementById('email').value.trim(),
        contact_number: document.getElementById('contact_number').value.trim(),
        established_date: document.getElementById('established_date').value,
        description: document.getElementById('description').value.trim(),
        is_active: document.getElementById('is_active').value === 'true'
    };

    if (!/^\d{10}$/.test(departmentData.contact_number)) {
        formMessage.textContent =
            'Contact number must contain exactly 10 digits.';
        return;
    }

    const isEditing = Boolean(DEPARTMENT_ID);

    const url = isEditing
        ? `${API_BASE_URL}/departments/${DEPARTMENT_ID}/`
        : `${API_BASE_URL}/departments/`;

    try {
        const response = await fetch(url, {
            method: isEditing ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(departmentData)
        });

        const result = await response.json();

        if (!response.ok) {
            const errors = Object.entries(result)
                .map(([field, messages]) =>
                    `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`
                )
                .join(' | ');

            throw new Error(errors || 'Unable to save department.');
        }

        alert(
            isEditing
                ? 'Department updated successfully!'
                : 'Department created successfully!'
        );

        window.location.href = '/departments/';

    } catch (error) {
        formMessage.textContent = error.message;
    }
});


document.addEventListener('DOMContentLoaded', loadDepartmentForEdit);
