# NexusFlow - Premium Task Management System

NexusFlow is a modern, responsive, and aesthetically stunning Employee Task Management System. Built entirely on the frontend with modern HTML5, vanilla CSS3, and JavaScript, it features a glassmorphic dark-theme user interface designed to maximize productivity and visual clarity.

---

## 🚀 Live Demo & Running Locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Serve the application using any local web server (e.g. VS Code Live Server, Python HTTP server, or Node.js `http-server`).
   - If using Python, run this in your command line:
     ```bash
     python -m http.server 8888
     ```
   - Open https://task-management-system-tau-livid.vercel.app  in your web browser.

---

## 🔑 Demo Account Credentials

Use these pre-seeded profiles to explore the system:

| Role | Email | Password | Employee ID | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | `admin@task.com` | `admin123` | `ADMIN` | Full control over task creation, analytics overview, status toggling, deletion, and search. |
| **Employee** | `emp101@task.com` | `emp123` | `EMP101` | **Alice Smith** - View assigned tasks, update completion status. |
| **Employee** | `emp102@task.com` | `emp123` | `EMP102` | **Bob Johnson** - View assigned tasks, update completion status. |

---

## ✨ Key Features

- **Role-Based Views**: Clean separation between administrative and individual employee dashboards.
- **Real-Time Analytics**: Admin dashboard displays total tasks, completed vs. pending tasks, and automatic calculations of team completion percentages.
- **Smart Autofill**: In the Admin Dashboard, typing a valid Employee ID (e.g. `EMP101`) automatically resolves and inputs the employee's name.
- **Dynamic Profile Generation**: Assigning a task to a new Employee ID (e.g. `EMP105`) automatically registers them in the system, allowing them to log in immediately with default credentials (`emp105@task.com` / `emp123`).
- **Interactive Status Switches**: Toggle task status between completed and pending in real-time, with immediate dashboard recalculation.
- **Instant Search/Filter**: Filter corporate tasks by Employee ID, Name, or Task Title in real-time.
- **Toast Notifications**: Interactive sliding feedback toasts for every action.
- **Persistent Data**: Powered by browser `localStorage` to keep tasks and registered users saved across page refreshes.

---

## 📂 File Structure
mp online/ │ ├── index.html # HTML layout containing login, admin panel, and employee views ├── style.css # Custom cyber-purple glassmorphic styling and animations ├── app.js # Main state logic, role authentication, and local storage syncing └── README.md # Documentation and user setup instructions
