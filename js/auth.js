// SkillBridge Auth Manager
class AuthManager {
  constructor() {
    this.USERS_KEY = 'sb_users';
    this.USER_KEY = 'sb_user';
    this.createDemoAccounts();
  }

  createDemoAccounts() {
    let users = this.getUsers();
    const hasDemoLearner = users.some(u => u.email === 'learner@demo.com');
    const hasDemoTeacher = users.some(u => u.email === 'teacher@demo.com');
    if (!hasDemoLearner) {
      users.push({ id: 'demo_learner', name: 'Demo Learner', email: 'learner@demo.com', password: 'demo123', type: 'learner', enrolledCourses: [1, 2, 4], createdAt: new Date().toISOString() });
    }
    if (!hasDemoTeacher) {
      users.push({ id: 'demo_teacher', name: 'Demo Teacher', email: 'teacher@demo.com', password: 'demo123', type: 'teacher', teachingCourses: [3, 5], enrolledCourses: [], createdAt: new Date().toISOString() });
    }
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.USERS_KEY)) || []; }
    catch { return []; }
  }

  getCurrentUser() {
    try { return JSON.parse(localStorage.getItem(this.USER_KEY)); }
    catch { return null; }
  }

  isAuthenticated() { return !!this.getCurrentUser(); }

  register(name, email, password, type = 'learner') {
    const users = this.getUsers();
    if (users.some(u => u.email === email)) return { success: false, message: 'Email already registered.' };
    const user = { id: 'u_' + Date.now(), name, email, password, type, enrolledCourses: [], createdAt: new Date().toISOString() };
    users.push(user);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.updateAuthUI();
    return { success: true, user };
  }

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password.' };
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.updateAuthUI();
    return { success: true, user };
  }

  logout() {
    localStorage.removeItem(this.USER_KEY);
    this.updateAuthUI();
    window.location.href = this._resolveRoot('index.html');
  }

  enrollCourse(courseId) {
    const user = this.getCurrentUser();
    if (!user) return { success: false, message: 'Not logged in.' };
    const id = parseInt(courseId);
    if (!user.enrolledCourses) user.enrolledCourses = [];
    if (user.enrolledCourses.includes(id)) return { success: true, already: true };
    user.enrolledCourses.push(id);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    // Update in users array
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx > -1) { users[idx] = user; localStorage.setItem(this.USERS_KEY, JSON.stringify(users)); }
    return { success: true };
  }

  isEnrolled(courseId) {
    const user = this.getCurrentUser();
    if (!user) return false;
    return (user.enrolledCourses || []).includes(parseInt(courseId));
  }

  getEnrolledCourses() {
    const user = this.getCurrentUser();
    if (!user) return [];
    return user.enrolledCourses || [];
  }

  _resolveRoot(page) {
    const path = window.location.pathname;
    if (path.includes('/pages/')) return '../' + page;
    return page;
  }

  updateAuthUI() {
    const section = document.getElementById('authSection');
    if (!section) return;
    const user = this.getCurrentUser();
    if (user) {
      section.innerHTML = `
        <span class="auth-user-name">👤 ${user.name}</span>
        <button class="btn btn-outline btn-sm" onclick="auth.logout()">Logout</button>
      `;
    } else {
      section.innerHTML = `
        <a href="${this._resolveRoot('pages/login.html')}" class="btn btn-outline btn-sm">Login</a>
        <a href="${this._resolveRoot('pages/register.html')}" class="btn btn-primary btn-sm">Register</a>
      `;
    }
    this.setupNavDashboard();
  }

  setupNavDashboard() {
    const link = document.getElementById('nav_dashboard');
    if (!link) return;
    link.style.display = this.isAuthenticated() ? 'inline-flex' : 'none';
  }
}

const auth = new AuthManager();
document.addEventListener('DOMContentLoaded', () => { auth.updateAuthUI(); });
