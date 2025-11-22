// Recipe Ratings System
class RatingsManager {
    constructor() {
        this.storageKey = 'recipe-ratings';
        this.ratings = this.loadRatings();
    }
    
    loadRatings() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Error loading ratings:', error);
            return {};
        }
    }
    
    saveRatings() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.ratings));
            this.dispatchUpdateEvent();
        } catch (error) {
            console.error('Error saving ratings:', error);
        }
    }
    
    setRating(recipeId, rating, userComment = '') {
        if (rating < 1 || rating > 5) return false;
        
        this.ratings[recipeId] = {
            rating: rating,
            comment: userComment,
            date: new Date().toISOString(),
            helpful: 0,
            reported: false
        };
        
        this.saveRatings();
        return true;
    }
    
    getRating(recipeId) {
        return this.ratings[recipeId]?.rating || 0;
    }
    
    getAverageRating(recipeId) {
        // For multiple users, we'd calculate average from all ratings
        // For now, return the user's rating or recipe's default rating
        const userRating = this.getRating(recipeId);
        if (userRating > 0) return userRating;
        
        // Fallback to recipe's default rating
        const recipe = getRecipeById(recipeId);
        return recipe ? recipe.rating : 0;
    }
    
    getUserRating(recipeId) {
        return this.ratings[recipeId];
    }
    
    getAllRatings() {
        return { ...this.ratings };
    }
    
    markHelpful(recipeId) {
        if (this.ratings[recipeId]) {
            this.ratings[recipeId].helpful += 1;
            this.saveRatings();
            return true;
        }
        return false;
    }
    
    reportRating(recipeId) {
        if (this.ratings[recipeId]) {
            this.ratings[recipeId].reported = true;
            this.saveRatings();
            return true;
        }
        return false;
    }
    
    clearRating(recipeId) {
        if (this.ratings[recipeId]) {
            delete this.ratings[recipeId];
            this.saveRatings();
            return true;
        }
        return false;
    }
    
    dispatchUpdateEvent() {
        window.dispatchEvent(new CustomEvent('ratingsUpdated', {
            detail: { ratings: this.ratings }
        }));
    }
}

// Global ratings manager instance
const ratingsManager = new RatingsManager();

// Star rating component
function createStarRating(recipeId, currentRating = 0, interactive = true) {
    const container = document.createElement('div');
    container.className = `star-rating ${interactive ? 'interactive' : 'display-only'}`;
    
    const stars = document.createElement('div');
    stars.className = 'stars';
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.className = `star ${i <= currentRating ? 'active' : ''}`;
        star.textContent = '★';
        star.dataset.rating = i;
        
        if (interactive) {
            star.addEventListener('click', () => rateRecipe(recipeId, i));
            star.addEventListener('mouseenter', () => highlightStars(i));
            star.addEventListener('mouseleave', () => highlightStars(currentRating));
        }
        
        stars.appendChild(star);
    }
    
    container.appendChild(stars);
    
    if (interactive) {
        const ratingText = document.createElement('div');
        ratingText.className = 'rating-text';
        ratingText.textContent = currentRating > 0 ? `You rated this ${currentRating} star${currentRating !== 1 ? 's' : ''}` : 'Rate this recipe';
        container.appendChild(ratingText);
    }
    
    return container;
}

function highlightStars(rating) {
    document.querySelectorAll('.star-rating.interactive .star').forEach((star, index) => {
        star.classList.toggle('active', index < rating);
    });
}

function rateRecipe(recipeId, rating) {
    const success = ratingsManager.setRating(recipeId, rating);
    if (success) {
        showNotification(`Rated ${rating} star${rating !== 1 ? 's' : ''}!`, 'success');
        
        // Update the star rating display
        const ratingContainer = document.querySelector(`[data-recipe-id="${recipeId}"] .star-rating`);
        if (ratingContainer) {
            ratingContainer.replaceWith(createStarRating(recipeId, rating, true));
        }
        
        // Update recipe card ratings if they exist
        updateRecipeCardRatings();
    }
}

function updateRecipeCardRatings() {
    document.querySelectorAll('.recipe-card').forEach(card => {
        const recipeId = card.querySelector('.favorite-btn')?.dataset.recipeId;
        if (recipeId) {
            const userRating = ratingsManager.getRating(recipeId);
            if (userRating > 0) {
                const ratingElement = card.querySelector('.user-rating');
                if (ratingElement) {
                    ratingElement.textContent = `Your rating: ${userRating}/5`;
                }
            }
        }
    });
}