
const studentTableBody = document.getElementById('student-table-body');
const studentMessage = document.getElementById('student-message');

// Safely create a table cell.
function createCell(value) {
    const cell = document.createElement('td');
    cell.textContent = value ?? '—';
    return cell;
}

// Display students in the table.
function displayStudents(students) {
    studentTableBody.replaceChildren();

    if (students.length === 0) {
        studentMessage.textContent = 'No students found.';
        return;
    }

    studentMessage.textContent =
        `${students.length} student(s) found.`;

    students.forEach(student => {
        const row = document.createElement('tr');

        row.appendChild(createCell(student.roll_number));

        const name = `${student.first_name} ${student.last_name}`;
        row.appendChild(createCell(name));

        row.appendChild(createCell(student.email));
        row.appendChild(createCell(student.phone_number));

        // Display the department name if the API provides it.
        row.appendChild(createCell(
            student.department_name ??
            student.department_detail?.department_name ??
            student.department
        ));

        row.appendChild(createCell(student.course_name));
        row.appendChild(createCell(`${student.percentage}%`));

        // Create the student status badge.
        const statusCell = document.createElement('td');
        const statusBadge = document.createElement('span');

      const statusClasses = {
    Active: 'active-status',
    Inactive: 'inactive-status',
    Graduated: 'graduated-status'
};

statusBadge.textContent = student.student_status;

statusBadge.className =
    `status-badge ${statusClasses[student.student_status] || ''}`;

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // Create action buttons.
        const actionCell = document.createElement('td');

        const viewButton = document.createElement('button');
        viewButton.textContent = 'View';
        viewButton.className = 'action-button view-button';
        viewButton.addEventListener('click', () => {
            window.location.href =
                `/students/view/${student.id}/`;
        });

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'action-button edit-button';
        editButton.addEventListener('click', () => {
            window.location.href =
                `/students/edit/${student.id}/`;
        });

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'action-button delete-button';
        deleteButton.addEventListener('click', () => {
            deleteStudent(student.id);
        });

        actionCell.append(viewButton, editButton, deleteButton);
        row.appendChild(actionCell);

        studentTableBody.appendChild(row);
    });
}

// Load departments into the filter dropdown.
async function loadDepartmentFilter() {
    const departmentSelect = document.getElementById(
        'student-department'
    );

    try {
        const response = await fetch(`${API_BASE_URL}/departments/`);

        if (!response.ok) {
            throw new Error('Unable to load departments.');
        }

        const departments = await response.json();

        departments.forEach(department => {
            const option = document.createElement('option');

            option.value = department.id;
            option.textContent = department.department_name;

            departmentSelect.appendChild(option);
        });

    } catch (error) {
        console.error('Department filter error:', error);
    }
}

// Retrieve students from the backend.
async function loadStudents() {
    studentMessage.textContent = 'Loading students...';
    studentTableBody.replaceChildren();

    const searchValue = document.getElementById(
        'student-search'
    ).value.trim();

    const departmentValue = document.getElementById(
        'student-department'
    ).value;

    const statusValue = document.getElementById(
        'student-status'
    ).value;

    const params = new URLSearchParams();

    if (searchValue) {
        params.append('search', searchValue);
    }

    if (departmentValue) {
        params.append('department', departmentValue);
    }

    if (statusValue) {
        params.append('status', statusValue);
    }

    const queryString = params.toString();

    const url = queryString
        ? `${API_BASE_URL}/students/?${queryString}`
        : `${API_BASE_URL}/students/`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Unable to retrieve students.');
        }

        const students = await response.json();

        if (!Array.isArray(students)) {
            throw new Error('Unexpected student API response.');
        }

        displayStudents(students);

    } catch (error) {
        studentMessage.textContent =
            'Could not load students. Please check the backend server.';

        console.error('Student loading error:', error);
    }
}

// Delete a student.
async function deleteStudent(studentId) {
    const confirmed = confirm(
        'Are you sure you want to delete this student?'
    );

    if (!confirmed) return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/students/${studentId}/`,
            { method: 'DELETE' }
        );

        if (!response.ok) {
            throw new Error('Unable to delete student.');
        }

        alert('Student deleted successfully!');
        loadStudents();

    } catch (error) {
        alert('Could not delete student. Please try again.');
        console.error('Student deletion error:', error);
    }
}

// Search button.
document.getElementById('search-students')
    .addEventListener('click', loadStudents);

 document.getElementById('student-search')
    .addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            loadStudents();
        }
    });

// Reset search and filters.
document.getElementById('reset-students')
    .addEventListener('click', function () {
        document.getElementById('student-search').value = '';
        document.getElementById('student-department').value = '';
        document.getElementById('student-status').value = '';

        loadStudents();
    });

// Add student button.
document.getElementById('add-student-button')
    .addEventListener('click', function () {
        window.location.href = '/students/add/';
    });

// Load data when the page opens.
document.addEventListener('DOMContentLoaded', async function () {
    await loadDepartmentFilter();
    await loadStudents();
});
