// Utility functions

// Debounce function for search
function debounce(func, delay = 300) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Format time in minutes to readable string
function formatTime(minutes) {
    if (minutes < 60) {
        return `${minutes}m`;
    } else {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
}

// Format serving size
function formatServings(servings) {
    return `${servings} ${servings === 1 ? 'serving' : 'servings'}`;
}

// Format difficulty with emoji
function formatDifficulty(difficulty) {
    const emojis = {
        easy: '🟢',
        medium: '🟡',
        hard: '🔴'
    };
    return `${emojis[difficulty] || ''} ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}`;
}

// Create HTML element with attributes and content
function createElement(tag, attributes = {}, content = '') {
    const element = document.createElement(tag);
    
    // Set attributes
    Object.entries(attributes).forEach(([key, value]) => {
        if (key === 'className') {
            element.className = value;
        } else if (key === 'dataset') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else {
            element.setAttribute(key, value);
        }
    });
    
    // Set content
    if (typeof content === 'string') {
        element.innerHTML = content;
    } else if (Array.isArray(content)) {
        content.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
    } else if (content) {
        element.appendChild(content);
    }
    
    return element;
}

// Show notification
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = createElement('div', {
        className: `notification notification-${type}`
    }, message);

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: ${type === 'error' ? '#EF4444' : type === 'success' ? '#10B981' : '#3B82F6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Update favorite button ARIA label
function updateFavoriteButton(recipeId, button) {
    const favorites = JSON.parse(localStorage.getItem('recipe-favorites') || '[]');
    const isFavorite = favorites.includes(recipeId);
    const icon = button.querySelector('.favorite-icon');
    
    if (isFavorite) {
        icon.textContent = '❤️';
        button.setAttribute('aria-label', 'Remove from favorites');
    } else {
        icon.textContent = '🤍';
        button.setAttribute('aria-label', 'Add to favorites');
    }
}

// Announce dynamic content changes
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Format amount for serving adjustments
function formatAmount(amount) {
    // Convert decimal to fraction if appropriate
    const fractions = {
        0.25: '¼',
        0.33: '⅓',
        0.5: '½',
        0.67: '⅔',
        0.75: '¾'
    };
    
    const whole = Math.floor(amount);
    const decimal = amount - whole;
    
    // Find closest fraction
    let fractionStr = '';
    let closestDiff = 0.1;
    
    for (const [dec, frac] of Object.entries(fractions)) {
        const diff = Math.abs(decimal - parseFloat(dec));
        if (diff < closestDiff) {
            closestDiff = diff;
            fractionStr = frac;
        }
    }
    
    if (closestDiff > 0.08) {
        // No close fraction, use decimal with smart rounding
        if (amount % 1 === 0) {
            return amount.toString();
        } else if (amount < 1) {
            return amount.toFixed(2).replace(/\.?0+$/, '');
        } else {
            return amount.toFixed(1).replace(/\.0$/, '');
        }
    }
    
    return whole > 0 ? `${whole} ${fractionStr}` : fractionStr;
}

// Adjust recipe servings
function adjustRecipeServings(recipe, newServings) {
    const ratio = newServings / recipe.servings;
    
    return {
        ...recipe,
        servings: newServings,
        ingredients: recipe.ingredients.map(ingredient => ({
            ...ingredient,
            amount: ingredient.amount * ratio,
            displayAmount: formatAmount(ingredient.amount * ratio)
        })),
        nutrition: Object.fromEntries(
            Object.entries(recipe.nutrition).map(([key, value]) => [
                key,
                Math.round(value * ratio)
            ])
        )
    };
}

// Get recently viewed recipes
function getRecentlyViewed() {
    try {
        const stored = localStorage.getItem('recently-viewed');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        return [];
    }
}

// Get recently viewed recipes with full data
function getRecentlyViewedRecipes(allRecipes) {
    const recentlyViewedIds = getRecentlyViewed();
    return recentlyViewedIds
        .map(id => allRecipes.find(recipe => recipe.id === id))
        .filter(Boolean);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        debounce,
        formatTime,
        formatServings,
        formatDifficulty,
        createElement,
        showNotification
    };
}