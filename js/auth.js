// User Authentication and Account Management
class AuthManager {
    constructor() {
        this.storageKey = 'recipe-finder-users';
        this.currentUserKey = 'recipe-finder-current-user';
        this.users = this.loadUsers();
        this.currentUser = this.loadCurrentUser();
    }
    
    loadUsers() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) return JSON.parse(stored);
            
            // Create demo users
            const demoUsers = [
                {
                    id: '1',
                    username: 'foodlover',
                    email: 'demo@recipefinder.com',
                    password: 'demo123',
                    name: 'Food Lover',
                    avatar: '👨‍🍳',
                    joinDate: '2024-01-01',
                    preferences: {
                        dietary: [],
                        defaultServings: 4,
                        measurementSystem: 'metric', // metric or imperial
                        theme: 'light'
                    },
                    stats: {
                        recipesTried: 12,
                        reviewsWritten: 8,
                        favorites: 15
                    }
                }
            ];
            
            this.saveUsers(demoUsers);
            return demoUsers;
        } catch (error) {
            console.error('Error loading users:', error);
            return [];
        }
    }
    
    saveUsers(users) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(users));
        } catch (error) {
            console.error('Error saving users:', error);
        }
    }
    
    loadCurrentUser() {
        try {
            const stored = localStorage.getItem(this.currentUserKey);
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            console.error('Error loading current user:', error);
            return null;
        }
    }
    
    saveCurrentUser(user) {
        try {
            if (user) {
                localStorage.setItem(this.currentUserKey, JSON.stringify(user));
            } else {
                localStorage.removeItem(this.currentUserKey);
            }
            this.currentUser = user;
            this.dispatchAuthEvent();
        } catch (error) {
            console.error('Error saving current user:', error);
        }
    }
    
    register(userData) {
        // Check if user already exists
        if (this.users.find(u => u.email === userData.email)) {
            return { success: false, error: 'Email already registered' };
        }
        
        if (this.users.find(u => u.username === userData.username)) {
            return { success: false, error: 'Username already taken' };
        }
        
        const newUser = {
            id: Date.now().toString(),
            username: userData.username,
            email: userData.email,
            password: userData.password, // In real app, hash this
            name: userData.name,
            avatar: userData.avatar || '👤',
            joinDate: new Date().toISOString().split('T')[0],
            preferences: {
                dietary: [],
                defaultServings: 4,
                measurementSystem: 'metric',
                theme: 'light'
            },
            stats: {
                recipesTried: 0,
                reviewsWritten: 0,
                favorites: 0
            }
        };
        
        this.users.push(newUser);
        this.saveUsers(this.users);
        this.saveCurrentUser(newUser);
        
        return { success: true, user: newUser };
    }
    
    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.saveCurrentUser(user);
            return { success: true, user };
        }
        return { success: false, error: 'Invalid email or password' };
    }
    
    logout() {
        this.saveCurrentUser(null);
        showNotification('Logged out successfully', 'info');
    }
    
    updateUserPreferences(preferences) {
        if (!this.currentUser) return false;
        
        this.currentUser.preferences = { ...this.currentUser.preferences, ...preferences };
        this.saveCurrentUser(this.currentUser);
        
        // Update in users array
        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex > -1) {
            this.users[userIndex] = this.currentUser;
            this.saveUsers(this.users);
        }
        
        this.dispatchAuthEvent();
        return true;
    }
    
    updateUserStats(stats) {
        if (!this.currentUser) return false;
        
        this.currentUser.stats = { ...this.currentUser.stats, ...stats };
        this.saveCurrentUser(this.currentUser);
        
        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex > -1) {
            this.users[userIndex] = this.currentUser;
            this.saveUsers(this.users);
        }
        
        return true;
    }
    
    isLoggedIn() {
        return this.currentUser !== null;
    }
    
    dispatchAuthEvent() {
        window.dispatchEvent(new CustomEvent('authStateChanged', {
            detail: { user: this.currentUser, isLoggedIn: this.isLoggedIn() }
        }));
    }
}

// Global auth manager instance
const authManager = new AuthManager();

// Update navigation based on auth state
function updateNavigationAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    
    if (authManager.isLoggedIn()) {
        // User is logged in
        if (loginBtn) loginBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        if (userName) userName.textContent = authManager.currentUser.name;
        if (userAvatar) userAvatar.textContent = authManager.currentUser.avatar;
    } else {
        // User is not logged in
        if (loginBtn) loginBtn.style.display = 'flex';
        if (userMenu) userMenu.style.display = 'none';
    }
}

// Initialize auth state on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavigationAuth();
    window.addEventListener('authStateChanged', updateNavigationAuth);
});