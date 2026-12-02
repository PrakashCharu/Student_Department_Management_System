
const studentForm = document.getElementById('student-form');
const studentFormMessage = document.getElementById(
    'student-form-message'
);

const isEditMode = Boolean(STUDENT_ID);

// Today's date in YYYY-MM-DD format.
function getTodayDate() {
    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
        .toISOString()
        .split('T')[0];
}

// Display errors.
function showError(message) {
    studentFormMessage.textContent = message;
    studentFormMessage.className = 'form-message error-message';
}

// Display success.
function showSuccess(message) {
    studentFormMessage.textContent = message;
    studentFormMessage.className = 'form-message success-message';
}

// Safely display API validation errors.
function formatApiErrors(result) {
    if (!result || typeof result !== 'object') {
        return 'Unable to save student details.';
    }

    return Object.entries(result)
        .map(([field, errors]) => {
            const message = Array.isArray(errors)
                ? errors.join(', ')
                : String(errors);

            return `${field}: ${message}`;
        })
        .join('\n');
}

// Calculate age.
function calculateAge(dateOfBirth) {
    const birthDate = new Date(`${dateOfBirth}T00:00:00`);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    if (
        today.getMonth() < birthDate.getMonth() ||
        (
            today.getMonth() === birthDate.getMonth() &&
            today.getDate() < birthDate.getDate()
        )
    ) {
        age--;
    }

    return age;
}

// Get department ID whether API returns an ID or an object.
function getDepartmentId(student) {
    if (
        student.department &&
        typeof student.department === 'object'
    ) {
        return student.department.id;
    }

    return student.department;
}

// Load departments.
// During editing, include the student's existing department even if inactive.
async function loadDepartments(currentDepartmentId = null) {
    const departmentSelect = document.getElementById('department');

    const response = await fetch(`${API_BASE_URL}/departments/`);

    if (!response.ok) {
        throw new Error('Unable to retrieve departments.');
    }

    const departments = await response.json();

    if (!Array.isArray(departments)) {
        throw new Error('Unexpected department API response.');
    }

    departmentSelect.replaceChildren();

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select Department';
    departmentSelect.appendChild(defaultOption);

    departments
        .filter(department =>
            department.is_active ||
            String(department.id) === String(currentDepartmentId)
        )
        .forEach(department => {
            const option = document.createElement('option');

            option.value = department.id;
            option.textContent =
                `${department.department_name} (${department.department_code})`;

            departmentSelect.appendChild(option);
        });

    if (currentDepartmentId !== null) {
        departmentSelect.value = String(currentDepartmentId);
    }
}

// Load an existing student's information into the form.
async function loadStudentForEditing() {
    const response = await fetch(
        `${API_BASE_URL}/students/${STUDENT_ID}/`
    );

    if (!response.ok) {
        throw new Error('Unable to retrieve the student record.');
    }

    const student = await response.json();

    document.getElementById('roll_number').value =
        student.roll_number ?? '';

    document.getElementById('first_name').value =
        student.first_name ?? '';

    document.getElementById('last_name').value =
        student.last_name ?? '';

    document.getElementById('email').value =
        student.email ?? '';

    document.getElementById('phone_number').value =
        student.phone_number ?? '';

    document.getElementById('date_of_birth').value =
        student.date_of_birth ?? '';

    document.getElementById('gender').value =
        student.gender ?? '';

    document.getElementById('address').value =
        student.address ?? '';

    document.getElementById('course_name').value =
        student.course_name ?? '';

    document.getElementById('admission_date').value =
        student.admission_date ?? '';

    document.getElementById('percentage').value =
        student.percentage ?? '';

    document.getElementById('student_status').value =
        student.student_status ?? 'Active';

    // Load departments after retrieving the student's current department.
    await loadDepartments(getDepartmentId(student));
}

// Initialize the form.
async function initializeStudentForm() {
    document.getElementById('date_of_birth').max = getTodayDate();
    document.getElementById('admission_date').max = getTodayDate();

    if (isEditMode) {
        document.getElementById('student-form-heading').textContent =
            'Edit Student Details';

        document.getElementById('save-student-button').textContent =
            'Update Student';

        document.querySelector(
            '.page-heading p'
        ).textContent =
            'Update personal, academic and department information.';

        studentFormMessage.textContent =
            'Loading existing student details...';

        try {
            await loadStudentForEditing();
            studentFormMessage.textContent = '';
        } catch (error) {
            showError(error.message);
            console.error('Student loading error:', error);
        }
    } else {
        try {
            await loadDepartments();
        } catch (error) {
            showError(error.message);
            console.error('Department loading error:', error);
        }
    }
}

// Validate the form.
function validateStudent(data) {
    if (!/^\d{10}$/.test(data.phone_number)) {
        return 'Phone number must contain exactly 10 digits.';
    }

    if (!data.date_of_birth) {
        return 'Please enter the date of birth.';
    }

    if (data.date_of_birth > getTodayDate()) {
        return 'Date of birth cannot be in the future.';
    }

    if (calculateAge(data.date_of_birth) < 16) {
        return 'Student must be at least 16 years old.';
    }

    if (!data.admission_date) {
        return 'Please enter the admission date.';
    }

    if (data.admission_date > getTodayDate()) {
        return 'Admission date cannot be in the future.';
    }

    const percentage = Number(data.percentage);

    if (
        data.percentage === '' ||
        !Number.isFinite(percentage) ||
        percentage < 0 ||
        percentage > 100
    ) {
        return 'Percentage must be between 0 and 100.';
    }

    if (!data.department) {
        return 'Please select a department.';
    }

    return null;
}

// Submit registration or update.
studentForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    studentFormMessage.textContent = '';

    const studentData = {
        roll_number: document.getElementById('roll_number').value.trim(),
        first_name: document.getElementById('first_name').value.trim(),
        last_name: document.getElementById('last_name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone_number: document.getElementById('phone_number').value.trim(),
        date_of_birth: document.getElementById('date_of_birth').value,
        gender: document.getElementById('gender').value,
        address: document.getElementById('address').value.trim(),
        department: Number(document.getElementById('department').value),
        course_name: document.getElementById('course_name').value.trim(),
        admission_date: document.getElementById('admission_date').value,
        percentage: document.getElementById('percentage').value,
        student_status: document.getElementById('student_status').value
    };

    const validationError = validateStudent(studentData);

    if (validationError) {
        showError(validationError);
        return;
    }

    const saveButton = document.getElementById('save-student-button');

    saveButton.disabled = true;
    saveButton.textContent = isEditMode
        ? 'Updating...'
        : 'Registering...';

    try {
        const url = isEditMode
            ? `${API_BASE_URL}/students/${STUDENT_ID}/`
            : `${API_BASE_URL}/students/`;

        const response = await fetch(url, {
            method: isEditMode ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(studentData)
        });

        const result = response.status === 204
            ? {}
            : await response.json();

        if (!response.ok) {
            throw new Error(formatApiErrors(result));
        }

        showSuccess(
            isEditMode
                ? 'Student details updated successfully!'
                : 'Student registered successfully!'
        );

        setTimeout(() => {
            window.location.href = '/students/';
        }, 1200);

    } catch (error) {
        showError(error.message);
        console.error('Student save error:', error);

    } finally {
        saveButton.disabled = false;
        saveButton.textContent = isEditMode
            ? 'Update Student'
            : 'Register Student';
    }
});

// Cancel and return to the student list.
document.getElementById('cancel-student-form')
    .addEventListener('click', function () {
        window.location.href = '/students/';
    });

// Start the form.
document.addEventListener(
    'DOMContentLoaded',
    initializeStudentForm
);
