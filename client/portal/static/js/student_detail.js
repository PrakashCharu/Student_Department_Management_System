
const detailMessage = document.getElementById(
    'student-detail-message'
);

// Display a date in a readable format.
function formatStudentDate(dateValue) {
    if (!dateValue) return '—';

    const date = new Date(`${dateValue}T00:00:00`);

    if (Number.isNaN(date.getTime())) return dateValue;

    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// Safely display a value inside an element.
function setProfileValue(elementId, value) {
    document.getElementById(elementId).textContent =
        value ?? '—';
}

// Load one student from the backend.
async function loadStudentProfile() {
    detailMessage.textContent = 'Loading student information...';

    try {
        const response = await fetch(
            `${API_BASE_URL}/students/${STUDENT_ID}/`
        );

        if (!response.ok) {
            throw new Error(
                response.status === 404
                    ? 'Student record was not found.'
                    : 'Unable to retrieve student information.'
            );
        }

        const student = await response.json();

        // Basic personal information.
        const fullName =
            `${student.first_name ?? ''} ${student.last_name ?? ''}`.trim();

        setProfileValue('profile-name', fullName);
        setProfileValue(
            'profile-roll-number',
            `Roll Number: ${student.roll_number}`
        );

        setProfileValue('profile-first-name', student.first_name);
        setProfileValue('profile-last-name', student.last_name);
        setProfileValue('profile-email', student.email);
        setProfileValue('profile-phone', student.phone_number);
        setProfileValue(
            'profile-dob',
            formatStudentDate(student.date_of_birth)
        );
        setProfileValue('profile-gender', student.gender);
        setProfileValue('profile-address', student.address);

        // Use the student's first name for the profile avatar.
        document.getElementById('student-avatar').textContent =
            (student.first_name || 'S').charAt(0).toUpperCase();

        // Student status badge.
        const statusBadge = document.getElementById('profile-status');

        statusBadge.textContent = student.student_status ?? 'Unknown';

        const statusClass = {
            Active: 'active-status',
            Inactive: 'inactive-status',
            Graduated: 'graduated-status'
        };

        statusBadge.className =
            `status-badge ${statusClass[student.student_status] || ''}`;

        // Academic information.
        setProfileValue(
            'profile-course',
            student.course_name
        );

        setProfileValue(
            'profile-admission-date',
            formatStudentDate(student.admission_date)
        );

        setProfileValue(
            'profile-percentage',
            student.percentage != null
                ? `${student.percentage}%`
                : '—'
        );

        // The API may return a department ID or its name.
        let departmentName =
            student.department_name ??
            student.department_detail?.department_name ??
            null;

        if (!departmentName && student.department != null) {
            const departmentResponse = await fetch(
                `${API_BASE_URL}/departments/${student.department}/`
            );

            if (departmentResponse.ok) {
                const department = await departmentResponse.json();
                departmentName = department.department_name;
            }
        }

        setProfileValue(
            'profile-department',
            departmentName ?? student.department
        );

        detailMessage.textContent = '';

    } catch (error) {
        detailMessage.textContent = error.message;
        console.error('Student profile error:', error);
    }
}

// Navigate back to the student list.
document.getElementById('back-to-students')
    .addEventListener('click', function () {
        window.location.href = '/students/';
    });

// Navigate to the edit form.
document.getElementById('edit-student-button')
    .addEventListener('click', function () {
        window.location.href = `/students/edit/${STUDENT_ID}/`;
    });

document.addEventListener('DOMContentLoaded', loadStudentProfile);
