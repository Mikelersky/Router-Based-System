document.addEventListener('DOMContentLoaded', () => {
    // --- STATE & MOCK DATA ---
    const state = {
        activeEvent: 'Tech Horizon',
        presentCount: 120
    };

    const mockEvents = [
        { id: 1, name: 'Web Dev Bootcamp', date: 'Oct 12, 2023', time: '09:00 AM', venue: 'Virtual', status: 'Closed' },
        { id: 2, name: 'Tech Horizon', date: 'Oct 15, 2023', time: '10:00 AM', venue: 'Main Auditorium', status: 'Active' },
        { id: 3, name: 'UI/UX Seminar', date: 'Oct 20, 2023', time: '01:00 PM', venue: 'Room 304', status: 'Upcoming' },
    ];

    const mockAttendance = [
        { id: 1, name: 'Michael Smith', org: 'College of IT', device: 'Verified', timeIn: '09:50 AM', status: 'Present' },
        { id: 2, name: 'Sarah Connor', org: 'Engineering Soc', device: 'Verified', timeIn: '10:05 AM', status: 'Late' },
        { id: 3, name: 'James Doe', org: 'Business Club', device: 'Unregistered', timeIn: '--:--', status: 'Absent' },
    ];

    const mockDevices = [
        { id: 1, name: 'Michael Smith', deviceId: 'MAC:AA:BB:CC:DD', status: 'Registered (Disconnected)' },
        { id: 2, name: 'Sarah Connor', deviceId: 'MAC:11:22:33:44', status: 'Registered (Disconnected)' },
        { id: 3, name: 'James Doe', deviceId: 'MAC:55:66:77:88', status: 'Pending Connection' },
    ];

    const mockOfficers = [
        { id: 1, name: 'Admin Officer (You)', role: 'Super Admin', email: 'admin@ebams.edu', status: 'Active' },
        { id: 2, name: 'John Coordinator', role: 'Event Coordinator', email: 'john@ebams.edu', status: 'Active' },
        { id: 3, name: 'Jane Registration', role: 'Registration Staff', email: 'jane@ebams.edu', status: 'Inactive' },
    ];

    const mockLogs = [
        { time: '10:45 AM', action: 'Admin Officer generated Attendance Report for Tech Horizon.' },
        { time: '10:15 AM', action: 'Sarah Connor device registration verified.' },
        { time: '09:30 AM', action: 'Tech Horizon event status changed to Active.' },
    ];

    // --- NAVIGATION LOGIC ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.page-section');
    const pageTitle = document.getElementById('page-title');
    const sidebar = document.getElementById('sidebar');
    const mobileToggle = document.getElementById('sidebar-toggle');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all items and sections
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            // Add active to clicked item and corresponding section
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Update page title
            pageTitle.innerText = item.querySelector('span').innerText;

            // Close sidebar on mobile after clicking
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    mobileToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // --- INITIALIZE TABLES ---

    function renderEventTable() {
        const tbody = document.querySelector('#event-table tbody');
        if (!tbody) return;
        tbody.innerHTML = '';
        mockEvents.forEach(event => {
            const statusClass = event.status === 'Active' ? 'status-active' : (event.status === 'Closed' ? 'status-closed' : 'status-upcoming');
            const actionBtn = event.status === 'Active' ?
                `<button class="btn btn-outline btn-sm action-close-event" data-id="${event.id}">Close</button>` :
                `<button class="btn btn-outline btn-sm action-activate-event" data-id="${event.id}">Activate</button>`;

            tbody.innerHTML += `
                <tr>
                    <td><strong>${event.name}</strong></td>
                    <td>${event.date}</td>
                    <td>${event.time}</td>
                    <td>${event.venue}</td>
                    <td><span class="event-status ${statusClass}">${event.status}</span></td>
                    <td>
                        <button class="action-btn edit" title="Edit Event"><i class="fa-solid fa-pen-to-square"></i></button>
                        ${actionBtn}
                    </td>
                </tr>
            `;
        });

        // Add event listeners directly to the newly created buttons
        tbody.querySelectorAll('.action-activate-event').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.getAttribute('data-id'));
                const evt = mockEvents.find(e => e.id === id);
                if (evt) {
                    evt.status = 'Active';
                    console.log(`Event ${evt.name} activated.`);
                    renderEventTable(); // Re-render table
                }
            });
        });

        tbody.querySelectorAll('.action-close-event').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.getAttribute('data-id'));
                const evt = mockEvents.find(e => e.id === id);
                if (evt) {
                    evt.status = 'Closed';
                    console.log(`Event ${evt.name} closed.`);
                    renderEventTable(); // Re-render table
                }
            });
        });
    }

    function renderAttendanceTable() {
        const tbody = document.querySelector('#attendance-table tbody');
        const reportBody = document.querySelector('#report-table tbody');
        if (!tbody || !reportBody) return;

        tbody.innerHTML = '';
        reportBody.innerHTML = '';

        mockAttendance.forEach(record => {
            const badgeClass = record.status === 'Present' ? 'badge-present' : (record.status === 'Late' ? 'badge-late' : '');
            const row = `
                <tr>
                    <td><strong>${record.name}</strong></td>
                    <td>${record.org}</td>
                    <td><span class="badge-status ${record.device === 'Verified' ? 'badge-present' : ''}">${record.device}</span></td>
                    <td>${record.timeIn}</td>
                    <td><span class="badge-status ${badgeClass}">${record.status}</span></td>
                </tr>
            `;
            tbody.innerHTML += row;

            const rRow = `
                <tr>
                    <td><strong>${record.name}</strong></td>
                    <td>${record.org}</td>
                    <td>${record.timeIn}</td>
                    <td><span class="badge-status ${badgeClass}">${record.status}</span></td>
                </tr>
            `;
            reportBody.innerHTML += rRow;
        });
    }

    function renderDeviceTable() {
        const tbody = document.querySelector('#device-table tbody');
        if (!tbody) return;
        tbody.innerHTML = '';
        mockDevices.forEach(device => {
            const badgeClass = device.status === 'Registered' ? 'badge-present' : 'badge-late';
            tbody.innerHTML += `
                <tr>
                    <td><strong>${device.name}</strong></td>
                    <td style="font-family: monospace;">${device.deviceId}</td>
                    <td><span class="badge-status ${badgeClass}">${device.status}</span></td>
                    <td>
                        <button class="action-btn edit" title="Reset Device"><i class="fa-solid fa-rotate-right"></i></button>
                        <button class="action-btn delete" title="Remove Device"><i class="fa-solid fa-trash-can"></i></button>
                    </td>
                </tr>
            `;
        });
    }

    function renderOfficerTable() {
        const tbody = document.querySelector('#officer-table tbody');
        if (!tbody) return;
        tbody.innerHTML = '';
        mockOfficers.forEach(officer => {
            const badgeClass = officer.status === 'Active' ? 'badge-present' : 'badge-late';
            tbody.innerHTML += `
                <tr>
                    <td><strong>${officer.name}</strong></td>
                    <td>${officer.role}</td>
                    <td>${officer.email}</td>
                    <td><span class="badge-status ${badgeClass}">${officer.status}</span></td>
                    <td>
                        <button class="action-btn edit" title="Edit Officer"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button class="action-btn delete" title="Deactivate Officer"><i class="fa-solid fa-ban"></i></button>
                    </td>
                </tr>
            `;
        });
    }

    function renderLogs() {
        const ul = document.getElementById('activity-log-list');
        if (!ul) return;
        ul.innerHTML = '';
        mockLogs.forEach(log => {
            ul.innerHTML += `
                <li>
                    <span class="time">${log.time}</span>
                    <span class="action">${log.action}</span>
                </li>
            `;
        });
    }

    renderEventTable();
    renderAttendanceTable();
    renderDeviceTable();
    renderOfficerTable();
    renderLogs();

    // --- MODALS ---
    const btnCreateEvent = document.getElementById('btn-create-event');
    const modalCreateEvent = document.getElementById('modal-create-event');
    const btnAddOfficer = document.getElementById('btn-add-officer');
    const modalAddOfficer = document.getElementById('modal-add-officer');
    const btnRegisterDevice = document.getElementById('btn-register-device');
    const modalRegisterDevice = document.getElementById('modal-register-device');
    const closeBtns = document.querySelectorAll('.btn-close, .btn-close-modal');

    if (btnCreateEvent) {
        btnCreateEvent.addEventListener('click', () => {
            modalCreateEvent.classList.add('active');
        });
    }

    if (btnAddOfficer) {
        btnAddOfficer.addEventListener('click', () => {
            modalAddOfficer.classList.add('active');
        });
    }

    if (btnRegisterDevice) {
        btnRegisterDevice.addEventListener('click', () => {
            modalRegisterDevice.classList.add('active');
        });
    }

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    document.getElementById('btn-save-event')?.addEventListener('click', () => {
        console.log('Creating new event...');
        modalCreateEvent.classList.remove('active');
        // Add mock log
        mockLogs.unshift({ time: 'Just now', action: 'New event created.' });
        renderLogs();
    });

    document.getElementById('btn-save-officer')?.addEventListener('click', () => {
        console.log('Adding new officer...');
        modalAddOfficer.classList.remove('active');
    });

    document.getElementById('btn-save-device')?.addEventListener('click', () => {
        const name = document.getElementById('admin-reg-name').value;
        const studentId = document.getElementById('admin-reg-studentid').value;
        const college = document.getElementById('admin-reg-college').value;
        const course = document.getElementById('admin-reg-course').value;
        const year = document.getElementById('admin-reg-year').value;
        const section = document.getElementById('admin-reg-section').value;
        const mac = document.getElementById('admin-reg-mac').value;

        console.log(`Manual Registration: Name: ${name}, ID: ${studentId}, MAC: ${mac}, College: ${college}, Course: ${course}, Year: ${year}, Sec: ${section}`);

        if (modalRegisterDevice) modalRegisterDevice.classList.remove('active');
        alert(`Successfully registered device for ${name || 'Student'} manually.`);

        // Add mock device
        mockDevices.unshift({
            id: mockDevices.length + 1,
            name: name || 'New Student',
            deviceId: mac || 'MAC:XX:XX:XX:XX',
            status: 'Registered (Disconnected)'
        });
        renderDeviceTable();

        // Add mock log
        mockLogs.unshift({ time: 'Just now', action: `Manually registered device for ${name || 'User'}.` });
        renderLogs();
    });

    // --- SPECIFIC BUTTON INTERACTIONS ---

    // Simulate Attendance
    const btnSimulate = document.getElementById('btn-simulate-attendance');
    const displayPresent = document.getElementById('live-present-count');
    const dashPresent = document.getElementById('dash-present-participants');

    if (btnSimulate) {
        btnSimulate.addEventListener('click', () => {
            state.presentCount += Math.floor(Math.random() * 3) + 1; // Add 1-3 people randomly

            // Animate number change
            displayPresent.classList.add('pulse-animation');

            displayPresent.innerText = state.presentCount;
            if (dashPresent) dashPresent.innerText = state.presentCount;

            console.log(`Simulated attendance scan. New count: ${state.presentCount}`);

            setTimeout(() => {
                displayPresent.classList.remove('pulse-animation');
            }, 1000);
        });
    }

    // Export Buttons
    document.getElementById('btn-export-pdf')?.addEventListener('click', () => {
        console.log('Exporting report as PDF...');
        alert('Report exported as PDF (Mock)');
    });

    document.getElementById('btn-export-excel')?.addEventListener('click', () => {
        console.log('Exporting report as Excel...');
        alert('Report exported as Excel (Mock)');
    });

    // Send Notification
    document.getElementById('btn-send-notification')?.addEventListener('click', () => {
        console.log('Sending notification...');
        alert('Notification sent to participants (Mock)');
    });
});
