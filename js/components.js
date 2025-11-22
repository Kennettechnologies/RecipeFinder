// Component creators for reusable UI elements

// Create recipe card component
function createRecipeCard(recipe) {
    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.innerHTML = `
        <div class="recipe-card-image-container">
            <img 
                src="${recipe.image.small}" 
                alt="${recipe.image.alt}" 
                class="recipe-card-image"
                loading="lazy"
            >
            <button class="favorite-btn" 
                    data-recipe-id="${recipe.id}"
                    aria-label="Add to favorites">
                <span class="favorite-icon">🤍</span>
            </button>
        </div>
        <div class="recipe-card-content">
            <h3 class="recipe-card-title">
                <a href="recipe-detail.html?id=${recipe.id}">${recipe.name}</a>
            </h3>
            <div class="recipe-card-meta">
                <span class="meta-item">
                    <span class="meta-icon">⏱️</span>
                    ${formatTime(recipe.prepTime + recipe.cookTime)}
                </span>
                <span class="meta-item">
                    <span class="meta-icon">👥</span>
                    ${formatServings(recipe.servings)}
                </span>
                <span class="meta-item">
                    ${formatDifficulty(recipe.difficulty)}
                </span>
            </div>
            <p class="recipe-card-description">${recipe.description}</p>
            <div class="recipe-card-actions">
                <a href="recipe-detail.html?id=${recipe.id}" class="btn btn-outline">View Recipe</a>
            </div>
        </div>
    `;

    // Add favorite functionality
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleFavorite(recipe.id, favoriteBtn);
    });

    // Update favorite button state
    updateFavoriteButton(recipe.id, favoriteBtn);

    return card;
}

// Create recipe grid from array of recipes
function createRecipeGrid(recipes, container) {
    container.innerHTML = '';
    
    if (recipes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No recipes found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    recipes.forEach(recipe => {
        const card = createRecipeCard(recipe);
        container.appendChild(card);
    });
}

// Favorite management
function toggleFavorite(recipeId, button) {
    const favorites = JSON.parse(localStorage.getItem('recipe-favorites') || '[]');
    const index = favorites.indexOf(recipeId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        announceToScreenReader('Recipe removed from favorites'); // ADD THIS LINE
    } else {
        favorites.push(recipeId);
        announceToScreenReader('Recipe added to favorites'); // ADD THIS LINE
    }
    
    localStorage.setItem('recipe-favorites', JSON.stringify(favorites));
    updateFavoriteButton(recipeId, button); // This now includes ARIA updates
    
    // Dispatch event for other components to listen to
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
}

function updateFavoriteButton(recipeId, button) {
    const favorites = JSON.parse(localStorage.getItem('recipe-favorites') || '[]');
    const isFavorite = favorites.includes(recipeId);
    const icon = button.querySelector('.favorite-icon');
    
    if (isFavorite) {
        icon.textContent = '❤️';
        icon.style.color = '#EF4444';
    } else {
        icon.textContent = '🤍';
        icon.style.color = '#6B7280';
    }
}

function isFavorite(recipeId) {
    const favorites = JSON.parse(localStorage.getItem('recipe-favorites') || '[]');
    return favorites.includes(recipeId);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createRecipeCard,
        createRecipeGrid,
        toggleFavorite,
        updateFavoriteButton,
        isFavorite
    };
}