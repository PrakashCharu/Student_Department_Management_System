
const departmentTableBody = document.getElementById(
    'department-table-body'
);

const departmentMessage = document.getElementById(
    'department-message'
);


// Create a table cell safely using textContent
function createCell(value) {
    const cell = document.createElement('td');
    cell.textContent = value ?? '';
    return cell;
}


// Display departments in the table

// Display departments in the table
function displayDepartments(departments) {
    departmentTableBody.replaceChildren();

    if (departments.length === 0) {
        departmentMessage.textContent = 'No departments found.';
        return;
    }

    departmentMessage.textContent =
        `${departments.length} department(s) found.`;

    departments.forEach(department => {
        const row = document.createElement('tr');

        row.appendChild(createCell(department.department_code));
        row.appendChild(createCell(department.department_name));
        row.appendChild(createCell(department.hod_name));
        row.appendChild(createCell(department.email));
        row.appendChild(createCell(department.contact_number));
        row.appendChild(createCell(department.student_count ?? 0));

        // Status badge
        const statusCell = document.createElement('td');
        const statusBadge = document.createElement('span');

        statusBadge.textContent = department.is_active
            ? 'Active'
            : 'Inactive';

        statusBadge.className = department.is_active
            ? 'status-badge active-status'
            : 'status-badge inactive-status';

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // Actions column
        const actionsCell = document.createElement('td');
        actionsCell.className = 'department-actions';

        // View button
        const viewButton = document.createElement('button');
        viewButton.textContent = 'View';
        viewButton.className = 'action-view';

        viewButton.addEventListener('click', function () {
            window.location.href =
                `/departments/view/${department.id}/`;
        });

        // Edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'action-edit';

        editButton.addEventListener('click', function () {
            window.location.href =
                `/departments/edit/${department.id}/`;
        });

        // Delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'action-delete';

        deleteButton.addEventListener('click', function () {
            deleteDepartment(
                department.id,
                department.department_name
            );
        });

        actionsCell.append(
            viewButton,
            editButton,
            deleteButton
        );

        row.appendChild(actionsCell);

        departmentTableBody.appendChild(row);
    });
}




// Retrieve departments from the backend API
async function loadDepartments() {
    departmentMessage.textContent = 'Loading departments...';
    departmentTableBody.replaceChildren();

    const searchValue = document.getElementById(
        'department-search'
    ).value.trim();

    const activeValue = document.getElementById(
        'department-status'
    ).value;

    const params = new URLSearchParams();

    if (searchValue) {
        params.append('search', searchValue);
    }

    if (activeValue !== '') {
        params.append('is_active', activeValue);
    }

    const queryString = params.toString();

    const url = queryString
        ? `${API_BASE_URL}/departments/?${queryString}`
        : `${API_BASE_URL}/departments/`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Unable to retrieve departments.');
        }

        const departments = await response.json();

        if (!Array.isArray(departments)) {
            throw new Error('Unexpected department API response.');
        }

        displayDepartments(departments);

    } catch (error) {
        departmentMessage.textContent =
            'Could not load departments. Please check the backend server.';

        console.error('Department loading error:', error);
    }
}


// Search button
document.getElementById('search-departments')
    .addEventListener('click', loadDepartments);


// Reset search and filter
document.getElementById('reset-departments')
    .addEventListener('click', function () {
        document.getElementById('department-search').value = '';
        document.getElementById('department-status').value = '';

        loadDepartments();
    });


// Load departments when the page opens
document.addEventListener('DOMContentLoaded', loadDepartments);

document.getElementById('add-department-button')
    .addEventListener('click', function () {
        window.location.href = '/departments/add/';
    });


// Delete a department
async function deleteDepartment(id, departmentName) {

    const confirmed = confirm(
        `Are you sure you want to delete "${departmentName}"?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/departments/${id}/`,
            {
                method: 'DELETE'
            }
        );

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));

            alert(
                errorData.detail ||
                'Unable to delete this department. Make sure no students are assigned to it.'
            );

            return;
        }

        alert('Department deleted successfully!');

        loadDepartments();

    } catch (error) {
        console.error('Department deletion error:', error);

        alert(
            'Could not connect to the server. Please try again.'
        );
    }
}
