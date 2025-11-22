// Recipes listing page functionality

let allRecipes = [];
let filteredRecipes = [];
let currentPage = 1;
const itemsPerPage = 8;

document.addEventListener('DOMContentLoaded', function() {
    initializeRecipesPage();
});

function initializeRecipesPage() {
    // Load all recipes
    allRecipes = getAllRecipes();
    filteredRecipes = [...allRecipes];
    
    // Check URL parameters for search/filter
    checkUrlParameters();
    
    // Setup event listeners
    setupEventListeners();
    
    // Display recipes
    displayRecipes();
    
    // Initialize favorites
    initializeFavorites();
}

function checkUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    const category = urlParams.get('category');
    const filter = urlParams.get('filter');
    const tag = urlParams.get('tag');
    
    // Apply search if present
    if (searchQuery) {
        document.getElementById('recipesSearch').value = searchQuery;
        filteredRecipes = searchRecipes(searchQuery);
    }
    
    // Apply category filter if present
    if (category) {
        document.getElementById('categoryFilter').value = category;
        applyFilters();
    }
    
    // Apply tag filter if present
    if (tag) {
        filteredRecipes = filterRecipesByTag(tag);
    }
    
    // Apply quick filter if present
    if (filter) {
        filteredRecipes = filterRecipesByTag(filter);
    }
}

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('recipesSearch');
    const searchButton = document.querySelector('.search-btn');
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // Filter functionality
    const filters = ['categoryFilter', 'difficultyFilter', 'timeFilter'];
    filters.forEach(filterId => {
        document.getElementById(filterId).addEventListener('change', applyFilters);
    });
    
    // Sort functionality
    document.getElementById('sortSelect').addEventListener('change', applySorting);
}

function performSearch() {
    const query = document.getElementById('recipesSearch').value.trim();
    if (query) {
        filteredRecipes = searchRecipes(query);
        applyFilters(); // Apply any active filters after search
    } else {
        filteredRecipes = [...allRecipes];
        applyFilters();
    }
    currentPage = 1;
    displayRecipes();
}

function applyFilters() {
    let recipes = [...allRecipes];
    
    // Get filter values
    const category = document.getElementById('categoryFilter').value;
    const difficulty = document.getElementById('difficultyFilter').value;
    const maxTime = document.getElementById('timeFilter').value;
    
    // Apply category filter
    if (category) {
        recipes = recipes.filter(recipe => 
            recipe.mealTypes.includes(category) || 
            recipe.cuisine.toLowerCase() === category
        );
    }
    
    // Apply difficulty filter
    if (difficulty) {
        recipes = recipes.filter(recipe => recipe.difficulty === difficulty);
    }
    
    // Apply time filter
    if (maxTime) {
        const maxTimeNum = parseInt(maxTime);
        recipes = recipes.filter(recipe => 
            (recipe.prepTime + recipe.cookTime) <= maxTimeNum
        );
    }
    
    filteredRecipes = recipes;
    currentPage = 1;
    displayRecipes();
}

function applySorting() {
    const sortBy = document.getElementById('sortSelect').value;
    
    switch (sortBy) {
        case 'name-asc':
            filteredRecipes.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredRecipes.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'time-asc':
            filteredRecipes.sort((a, b) => 
                (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime)
            );
            break;
        case 'time-desc':
            filteredRecipes.sort((a, b) => 
                (b.prepTime + b.cookTime) - (a.prepTime + a.cookTime)
            );
            break;
        case 'rating':
            filteredRecipes.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
        default:
            // Keep original order (newest first based on dateAdded)
            break;
    }
    
    displayRecipes();
}

function displayRecipes() {
    const container = document.getElementById('allRecipes');
    const countElement = document.getElementById('recipesCount');
    const paginationElement = document.getElementById('pagination');
    
    // Update count
    const countText = filteredRecipes.length === allRecipes.length 
        ? 'All Recipes' 
        : `${filteredRecipes.length} Recipe${filteredRecipes.length !== 1 ? 's' : ''} Found`;
    countElement.textContent = countText;
    
    // Calculate pagination
    const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageRecipes = filteredRecipes.slice(startIndex, endIndex);
    
    // Display recipes
    createRecipeGrid(pageRecipes, container);
    
    // Display pagination
    displayPagination(totalPages, paginationElement);
}

function displayPagination(totalPages, container) {
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} 
                onclick="changePage(${currentPage - 1})">
            Previous
        </button>
    `;
    
    // Page numbers
    paginationHTML += '<div class="pagination-pages">';
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <button class="pagination-page ${i === currentPage ? 'active' : ''}" 
                        onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += '<span class="pagination-dots">...</span>';
        }
    }
    
    paginationHTML += '</div>';
    
    // Next button
    paginationHTML += `
        <button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} 
                onclick="changePage(${currentPage + 1})">
            Next
        </button>
    `;
    
    container.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    displayRecipes();
    // Scroll to top of recipes
    document.getElementById('allRecipes').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function initializeFavorites() {
    if (!localStorage.getItem('recipe-favorites')) {
        localStorage.setItem('recipe-favorites', JSON.stringify([]));
    }
    
    updateAllFavoriteButtons();
    window.addEventListener('favoritesUpdated', updateAllFavoriteButtons);
}

function updateAllFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(button => {
        const recipeId = button.dataset.recipeId;
        updateFavoriteButton(recipeId, button);
    });
}

// Make functions available globally
window.changePage = changePage;
window.toggleFavorite = toggleFavorite;