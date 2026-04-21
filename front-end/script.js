document.addEventListener('DOMContentLoaded', () => {
    // Initial check for pre-filled inputs (browser autofill)
    document.querySelectorAll('.input-group input, .input-group select').forEach(input => {
        if (input.value !== '') {
            input.parentElement.classList.add('has-value');
        }

        // Add event listeners for focus and blur
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('has-value');
        });

        input.addEventListener('blur', () => {
            if (input.value === '') {
                input.parentElement.classList.remove('has-value');
            }
        });

        input.addEventListener('input', () => {
            if (input.value !== '') {
                input.parentElement.classList.add('has-value');
            } else {
                input.parentElement.classList.remove('has-value');
            }
        });
    });

    // Handle form submissions
    document.getElementById('form-login').addEventListener('submit', (e) => {
        e.preventDefault();
        const role = document.getElementById('login-role-hidden').value; // Always officer now
        const studentId = document.getElementById('login-student-id').value;

        console.log(`Login Attempt: Role: ${role}, ID: ${studentId}`);
        // Add actual authentication logic here when backend is ready
        alert(`Simulated Login successful as ${role.toUpperCase()}`);
        
        // Redirect to admin panel
        window.location.href = 'admin.html';
    });

    // --- MOCK STUDENT DB FOR AUTO-FILL ---
    const mockStudents = {
        "2021-12345": { name: "Michael Smith", college: "CCS", course: "BSIT", year: "3", section: "A" },
        "2022-67890": { name: "Sarah Connor", college: "CCS", course: "BSCS", year: "2", section: "B" },
    };

    const attStudentIdInput = document.getElementById('att-studentid');
    const attLoading = document.getElementById('att-loading');
    const attStudentInfo = document.getElementById('att-student-info');
    const btnSubmitAtt = document.getElementById('submit-attendance');

    if (attStudentIdInput) {
        let timeout = null;
        attStudentIdInput.addEventListener('input', (e) => {
            const val = e.target.value.trim();
            attStudentInfo.classList.add('hidden');
            btnSubmitAtt.disabled = true;

            if (val.length >= 5) {
                attLoading.classList.remove('hidden');
                clearTimeout(timeout);

                // Simulate network request
                timeout = setTimeout(() => {
                    attLoading.classList.add('hidden');
                    const student = mockStudents[val];

                    if (student) {
                        document.getElementById('att-display-name').innerText = student.name;
                        document.getElementById('att-display-college').innerText = student.college;
                        document.getElementById('att-display-course').innerText = student.course;
                        document.getElementById('att-display-year').innerText = student.year + " Year";
                        document.getElementById('att-display-section').innerText = "Section " + student.section;

                        // Set current time
                        const now = new Date();
                        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        document.getElementById('att-display-time').innerText = timeString;

                        attStudentInfo.classList.remove('hidden');
                        btnSubmitAtt.disabled = false;
                    }
                }, 600); // 600ms fake delay
            }
        });
    }

    // Handle Manual Attendance Submission
    const formAttendance = document.getElementById('form-attendance');
    if (formAttendance) {
        formAttendance.addEventListener('submit', (e) => {
            e.preventDefault();
            const eventId = document.getElementById('att-event').value;
            const type = document.querySelector('input[name="att-type"]:checked').value;
            const studentId = document.getElementById('att-studentid').value;
            const name = document.getElementById('att-display-name').innerText;

            console.log(`Manual Attendance: Event: ${eventId}, Type: ${type}, ID: ${studentId}, Name: ${name}`);

            alert(`Successfully recorded matching ${type.toUpperCase()} for ${name}.`);

            // Reset form partly
            attStudentIdInput.value = '';
            attStudentIdInput.parentElement.classList.remove('has-value');
            attStudentInfo.classList.add('hidden');
            btnSubmitAtt.disabled = true;
        });
    }

});

// Switch between Login and Manual Attendance forms
function switchForm(formType) {
    const loginForm = document.getElementById('form-login');
    const attForm = document.getElementById('form-attendance');
    const loginBtn = document.getElementById('btn-login');
    const attBtn = document.getElementById('btn-attendance');

    const activeBtnClasses = ['text-white', 'bg-white/10', 'shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]'];
    const inactiveBtnTextClass = 'text-[#a0aabf]';

    if (formType === 'login') {
        if (loginForm) {
            loginForm.classList.remove('hidden');
        }
        if (attForm) {
            attForm.classList.add('hidden');
        }

        if (loginBtn) {
            loginBtn.classList.add(...activeBtnClasses);
            loginBtn.classList.remove(inactiveBtnTextClass);
        }

        if (attBtn) {
            attBtn.classList.remove(...activeBtnClasses);
            attBtn.classList.add(inactiveBtnTextClass);
        }
    } else if (formType === 'attendance') {
        if (attForm) {
            attForm.classList.remove('hidden');
        }
        if (loginForm) {
            loginForm.classList.add('hidden');
        }

        if (attBtn) {
            attBtn.classList.add(...activeBtnClasses);
            attBtn.classList.remove(inactiveBtnTextClass);
        }

        if (loginBtn) {
            loginBtn.classList.remove(...activeBtnClasses);
            loginBtn.classList.add(inactiveBtnTextClass);
        }
    }
}
