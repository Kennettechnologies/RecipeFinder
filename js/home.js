// Home page functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeHomePage();
});

function initializeHomePage() {
    // Load featured recipes
    loadFeaturedRecipes();
    
    // Setup search functionality
    setupSearch();
    
    // Setup filter chips
    setupFilterChips();
    
    // Initialize favorites
    initializeFavorites();
}

function loadFeaturedRecipes() {
    const featuredContainer = document.getElementById('featuredRecipes');
    const featuredRecipes = getFeaturedRecipes();
    
    createRecipeGrid(featuredRecipes, featuredContainer);
}

function setupSearch() {
    const searchInput = document.getElementById('heroSearch');
    const searchButton = document.querySelector('.search-btn');
    
    const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
        }
    };
    
    // Search on button click
    searchButton.addEventListener('click', performSearch);
    
    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Debounced search for real-time suggestions (could be extended)
    const debouncedSearch = debounce((query) => {
        // Could show search suggestions here
        console.log('Searching for:', query);
    }, 300);
    
    searchInput.addEventListener('input', (e) => {
        debouncedSearch(e.target.value);
    });
}

function setupFilterChips() {
    const filterChips = document.querySelectorAll('.filter-chip');
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const filter = this.textContent.toLowerCase();
            
            // Remove active class from all chips
            filterChips.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked chip
            this.classList.add('active');
            
            // If not "All", redirect to recipes page with filter
            if (filter !== 'all') {
                window.location.href = `recipes.html?filter=${encodeURIComponent(filter)}`;
            }
        });
    });
}

function initializeFavorites() {
    // Initialize favorites in localStorage if not exists
    if (!localStorage.getItem('recipe-favorites')) {
        localStorage.setItem('recipe-favorites', JSON.stringify([]));
    }
    
    // Update all favorite buttons on the page
    updateAllFavoriteButtons();
    
    // Listen for favorites updates
    window.addEventListener('favoritesUpdated', updateAllFavoriteButtons);
}

function updateAllFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(button => {
        const recipeId = button.dataset.recipeId;
        updateFavoriteButton(recipeId, button);
    });
}

// Make functions available globally for HTML onclick handlers
window.toggleFavorite = toggleFavorite;