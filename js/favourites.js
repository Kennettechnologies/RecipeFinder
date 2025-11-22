// Favorites Page Functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeFavoritesPage();
});

function initializeFavoritesPage() {
    loadFavoriteRecipes();
    setupEventListeners();
}

function loadFavoriteRecipes() {
    const favorites = JSON.parse(localStorage.getItem('recipe-favorites') || '[]');
    const allRecipes = getAllRecipes();
    const favoriteRecipes = allRecipes.filter(recipe => favorites.includes(recipe.id));
    
    const container = document.getElementById('favoriteRecipes');
    const emptyState = document.getElementById('emptyState');
    
    if (favoriteRecipes.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        container.style.display = 'block';
        emptyState.style.display = 'none';
        createRecipeGrid(favoriteRecipes, container);
    }
    
    // Update favorite buttons
    updateAllFavoriteButtons();
}

function setupEventListeners() {
    // Listen for favorites updates
    window.addEventListener('favoritesUpdated', loadFavoriteRecipes);
    
    // Clear all favorites button
    const clearAllBtn = document.getElementById('clearAllFavorites');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', clearAllFavorites);
    }
}

function clearAllFavorites() {
    if (confirm('Are you sure you want to remove all recipes from your favorites?')) {
        localStorage.setItem('recipe-favorites', JSON.stringify([]));
        showNotification('All favorites cleared', 'info');
        loadFavoriteRecipes();
    }
}

// Update the navigation to include favorites
// Add this to your existing navigation in each HTML file:
/*
<div class="nav-actions">
    <button class="btn-icon" id="searchToggle">
        <span>🔍</span>
    </button>
    <a href="favorites.html" class="btn-icon">
        <span>❤️</span>
    </a>
</div>
*/