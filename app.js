// Default databases to seed if localStorage is empty
const defaultUsers = [
  { email: "admin@task.com", password: "admin123", role: "admin", name: "System Administrator", employeeId: "ADMIN" },
  { email: "emp101@task.com", password: "emp123", role: "employee", name: "Alice Smith", employeeId: "EMP101" },
  { email: "emp102@task.com", password: "emp123", role: "employee", name: "Bob Johnson", employeeId: "EMP102" },
  { email: "emp103@task.com", password: "emp123", role: "employee", name: "Charlie Brown", employeeId: "EMP103" }
];

const defaultTasks = [
  { id: "task_1", employeeId: "EMP101", employeeName: "Alice Smith", title: "Redesign landing page layout", priority: "High", deadline: "2026-07-20", completed: false },
  { id: "task_2", employeeId: "EMP102", employeeName: "Bob Johnson", title: "Optimize database index search speeds", priority: "Medium", deadline: "2026-07-18", completed: true },
  { id: "task_3", employeeId: "EMP103", employeeName: "Charlie Brown", title: "Update corporate privacy guidelines", priority: "Low", deadline: "2026-07-25", completed: false },
  { id: "task_4", employeeId: "EMP101", employeeName: "Alice Smith", title: "Integrate Stripe payment gateways", priority: "High", deadline: "2026-07-22", completed: false }
];

// App State
let users = [];
let tasks = [];
let currentUser = null;
let currentLoginRole = 'admin'; // 'admin' or 'employee'

// Initialise Database
function initDatabase() {
  if (!localStorage.getItem('nexus_users')) {
    localStorage.setItem('nexus_users', JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem('nexus_tasks')) {
    localStorage.setItem('nexus_tasks', JSON.stringify(defaultTasks));
  }
  
  users = JSON.parse(localStorage.getItem('nexus_users'));
  tasks = JSON.parse(localStorage.getItem('nexus_tasks'));
  
  // Check if session exists
  const savedUser = localStorage.getItem('nexus_session');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    loadDashboard();
  } else {
    showView('login-section');
  }
}

// Router utility
function showView(sectionId) {
  // Hide all sections
  document.getElementById('login-section').style.display = 'none';
  document.getElementById('admin-dashboard-section').style.display = 'none';
  document.getElementById('employee-dashboard-section').style.display = 'none';
  
  // Show target section
  document.getElementById(sectionId).style.display = sectionId === 'login-section' ? 'flex' : 'flex';
  
  // Header visibility & UI binding
  const navContainer = document.getElementById('nav-right-container');
  if (currentUser) {
    navContainer.style.display = 'flex';
    document.getElementById('header-username').textContent = currentUser.name;
    document.getElementById('header-user-badge').className = `user-badge ${currentUser.role}`;
  } else {
    navContainer.style.display = 'none';
  }
}

// Switch between Admin & Employee role tab on login page
function switchLoginRole(role) {
  currentLoginRole = role;
  
  const adminBtn = document.getElementById('btn-select-admin');
  const employeeBtn = document.getElementById('btn-select-employee');
  const hintBox = document.getElementById('login-credentials-hint');
  
  if (role === 'admin') {
    adminBtn.classList.add('active');
    employeeBtn.classList.remove('active');
    hintBox.innerHTML = `<strong>Demo Admin:</strong> admin@task.com / admin123`;
  } else {
    employeeBtn.classList.add('active');
    adminBtn.classList.remove('active');
    hintBox.innerHTML = `<strong>Demo Employee:</strong> emp101@task.com / emp123 (EMP101)<br><strong>Or:</strong> emp102@task.com / emp123 (EMP102)`;
  }
}

// Handle login submissions
function handleLogin(e) {
  e.preventDefault();
  
  const emailInput = document.getElementById('login-email').value.trim();
  const passwordInput = document.getElementById('login-password').value;
  
  // Find matching user
  const matchedUser = users.find(u => u.email.toLowerCase() === emailInput.toLowerCase() && u.password === passwordInput);
  
  if (!matchedUser) {
    showToast("Invalid credentials. Please try again.", "error");
    return;
  }
  
  if (matchedUser.role !== currentLoginRole) {
    showToast(`This email is registered as an ${matchedUser.role.toUpperCase()}. Please toggle the role selector above.`, "error");
    return;
  }
  
  // Successful Authentication
  currentUser = matchedUser;
  localStorage.setItem('nexus_session', JSON.stringify(currentUser));
  
  showToast(`Welcome back, ${currentUser.name}!`, "success");
  
  // Clear fields
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  
  loadDashboard();
}

// Direct router branching based on logged in user
function loadDashboard() {
  if (!currentUser) {
    showView('login-section');
    return;
  }
  
  if (currentUser.role === 'admin') {
    showView('admin-dashboard-section');
    renderAdminDashboard();
  } else {
    showView('employee-dashboard-section');
    renderEmployeeDashboard();
  }
}

// LOGOUT
document.getElementById('btn-header-logout').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('nexus_session');
  showToast("Logged out successfully.", "info");
  showView('login-section');
});

// Admin panel dynamic validation/autofill helper
function autoFillEmployeeName() {
  const empIdInput = document.getElementById('task-employee-id').value.trim().toUpperCase();
  const empNameInput = document.getElementById('task-employee-name');
  
  // Check if Employee ID exists
  const matchedUser = users.find(u => u.employeeId === empIdInput && u.role === 'employee');
  if (matchedUser) {
    empNameInput.value = matchedUser.name;
    empNameInput.style.borderColor = 'var(--success)';
  } else {
    empNameInput.value = '';
    empNameInput.style.borderColor = 'var(--border-color)';
  }
}

// RENDER ADMIN DASHBOARD DATA
function renderAdminDashboard() {
  const tableBody = document.getElementById('admin-tasks-tbody');
  const searchVal = document.getElementById('admin-search-input').value.trim().toLowerCase();
  
  // Filter tasks based on search input
  const filteredTasks = tasks.filter(t => 
    t.employeeId.toLowerCase().includes(searchVal) ||
    t.employeeName.toLowerCase().includes(searchVal) ||
    t.title.toLowerCase().includes(searchVal)
  );

  // Compute metrics
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // Update UI Metric values
  document.getElementById('metric-admin-total').textContent = total;
  document.getElementById('metric-admin-completed').textContent = completed;
  document.getElementById('metric-admin-pending').textContent = pending;
  document.getElementById('metric-admin-percentage').textContent = `${percentage}%`;
  
  // Populate Table
  if (filteredTasks.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8">
          <div class="empty-state">
            <i class="fa-solid fa-folder-open"></i>
            <p>No active tasks matching your filter criteria.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }
  
  tableBody.innerHTML = filteredTasks.map(t => {
    const priorityClass = t.priority === 'High' ? 'badge-danger' : (t.priority === 'Medium' ? 'badge-warning' : 'badge-primary');
    const statusText = t.completed ? 'Completed' : 'Pending';
    const statusClass = t.completed ? 'badge-success' : 'badge-warning';
    
    return `
      <tr id="row-${t.id}">
        <td><strong>${t.employeeId}</strong></td>
        <td>${t.employeeName}</td>
        <td>${t.title}</td>
        <td><span class="badge ${priorityClass}">${t.priority}</span></td>
        <td>${t.deadline}</td>
        <td><span class="badge ${statusClass}">${statusText}</span></td>
        <td>
          <label class="switch-label">
            <input type="checkbox" class="switch-input" ${t.completed ? 'checked' : ''} onchange="toggleTaskStatus('${t.id}')">
            <span class="switch-slider"></span>
          </label>
        </td>
        <td>
          <div class="action-buttons">
            <button class="btn-icon delete" onclick="deleteTask('${t.id}')" title="Delete Task">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// RENDER EMPLOYEE DASHBOARD DATA
function renderEmployeeDashboard() {
  const tableBody = document.getElementById('employee-tasks-tbody');
  
  // Filter tasks assigned to currently logged-in employee ID
  const empTasks = tasks.filter(t => t.employeeId.toUpperCase() === currentUser.employeeId.toUpperCase());
  
  // Metrics calculations
  const total = empTasks.length;
  const completed = empTasks.filter(t => t.completed).length;
  const pending = total - completed;
  
  // Set UI Badge Values
  document.getElementById('employee-profile-name').textContent = currentUser.name;
  document.getElementById('employee-profile-id').textContent = currentUser.employeeId;
  document.getElementById('metric-emp-pending').textContent = pending;
  document.getElementById('metric-emp-completed').textContent = completed;
  
  if (empTasks.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state">
            <i class="fa-solid fa-mug-hot"></i>
            <p>Congratulations! No tasks are assigned to you right now.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }
  
  tableBody.innerHTML = empTasks.map(t => {
    const priorityClass = t.priority === 'High' ? 'badge-danger' : (t.priority === 'Medium' ? 'badge-warning' : 'badge-primary');
    const statusText = t.completed ? 'Completed' : 'Pending';
    const statusClass = t.completed ? 'badge-success' : 'badge-warning';
    
    return `
      <tr id="row-${t.id}">
        <td>${t.title}</td>
        <td><span class="badge ${priorityClass}">${t.priority}</span></td>
        <td>${t.deadline}</td>
        <td><span class="badge ${statusClass}">${statusText}</span></td>
        <td>
          <label class="switch-label">
            <input type="checkbox" class="switch-input" ${t.completed ? 'checked' : ''} onchange="toggleTaskStatus('${t.id}')">
            <span class="switch-slider"></span>
          </label>
        </td>
      </tr>
    `;
  }).join('');
}

// RENDER SEARCH TABLE HELPER FOR ADMIN
function renderAdminTasksTable() {
  renderAdminDashboard();
}

// HANDLE TASK CREATION
function handleAddTask(e) {
  e.preventDefault();
  
  const empId = document.getElementById('task-employee-id').value.trim().toUpperCase();
  const empName = document.getElementById('task-employee-name').value.trim();
  const title = document.getElementById('task-title').value.trim();
  const priority = document.getElementById('task-priority').value;
  const deadline = document.getElementById('task-deadline').value;
  
  // Validation: Check if employee is real
  const userExists = users.some(u => u.employeeId === empId && u.role === 'employee');
  
  // Registering new employee dynamically if they are not in the database yet
  if (!userExists) {
    const formattedEmail = `${empId.toLowerCase()}@task.com`;
    const newEmpObject = {
      email: formattedEmail,
      password: "emp123", // default password
      role: "employee",
      name: empName,
      employeeId: empId
    };
    users.push(newEmpObject);
    localStorage.setItem('nexus_users', JSON.stringify(users));
    showToast(`New user profile generated for ${empName} (${empId}).`, "info");
  }
  
  // Create task structure
  const newTask = {
    id: `task_${Date.now()}`,
    employeeId: empId,
    employeeName: empName,
    title: title,
    priority: priority,
    deadline: deadline,
    completed: false
  };
  
  tasks.push(newTask);
  localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
  
  showToast("Task successfully assigned!", "success");
  
  // Clear forms & rebuild
  document.getElementById('add-task-form').reset();
  document.getElementById('task-employee-name').style.borderColor = 'var(--border-color)';
  renderAdminDashboard();
}

// DELETE TASK (Admin capability)
function deleteTask(taskId) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter(t => t.id !== taskId);
    localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
    showToast("Task deleted.", "info");
    renderAdminDashboard();
  }
}

// TOGGLE TASK STATUS (Admin & Employee capability)
function toggleTaskStatus(taskId) {
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  if (taskIndex !== -1) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
    
    showToast(`Task status set to ${tasks[taskIndex].completed ? 'Completed' : 'Pending'}.`, "success");
    
    // Refresh dashboard layout
    if (currentUser.role === 'admin') {
      renderAdminDashboard();
    } else {
      renderEmployeeDashboard();
    }
  }
}

// TOAST NOTIFICATIONS HELPER
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'fa-circle-info';
  if (type === 'success') icon = 'fa-circle-check';
  if (type === 'error') icon = 'fa-circle-exclamation';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Remove toast after animation completes
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Run application initializing on load
window.addEventListener('DOMContentLoaded', initDatabase);
