// Recipe Detail Page Functionality

let currentRecipe = null;
let currentServings = 4;
let shoppingList = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeRecipeDetail();
});

function initializeRecipeDetail() {
    // Get recipe ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get('id');
    
    if (!recipeId) {
        showNotification('Recipe not found', 'error');
        window.location.href = 'recipes.html';
        return;
    }
    
    // Load recipe data
    loadRecipe(recipeId);
    
    // Setup event listeners
    setupEventListeners();
    
    // Load related recipes
    loadRelatedRecipes();
    
    // Initialize shopping list
    initializeShoppingList();
}

function loadRecipe(recipeId) {
    currentRecipe = getRecipeById(recipeId);
    
    if (!currentRecipe) {
        showNotification('Recipe not found', 'error');
        window.location.href = 'recipes.html';
        return;
    }
    
    // Update recipe in recently viewed
    addToRecentlyViewed(recipeId);
    
    // Display recipe data
    displayRecipe();
}

function displayRecipe() {
    if (!currentRecipe) return;
    
    // Basic info
    document.getElementById('recipeTitle').textContent = currentRecipe.name;
    document.getElementById('recipeDescription').textContent = currentRecipe.description;
    document.getElementById('recipeImage').src = currentRecipe.image.large;
    document.getElementById('recipeImage').alt = currentRecipe.image.alt;
    
    // Metadata
    document.getElementById('recipeCategory').textContent = currentRecipe.cuisine;
    document.getElementById('recipeRating').textContent = currentRecipe.rating;
    document.getElementById('reviewCount').textContent = currentRecipe.reviewCount;
    
    // Stats
    document.getElementById('totalTime').textContent = formatTime(currentRecipe.prepTime + currentRecipe.cookTime);
    document.getElementById('difficulty').textContent = formatDifficulty(currentRecipe.difficulty);
    document.getElementById('calories').textContent = currentRecipe.nutrition.calories;
    
    // Update servings
    updateServingsDisplay();
    
    // Display ingredients
    displayIngredients();
    
    // Display instructions
    displayInstructions();
    
    // Display nutrition
    displayNutrition();
    
    // Display tags
    displayTags();
    
    // Update favorite button
    updateFavoriteButton(currentRecipe.id, document.getElementById('favoriteBtn'));
}

function updateServingsDisplay() {
    if (!currentRecipe) return;
    
    document.getElementById('servings').textContent = currentServings;
    
    // Update all serving buttons
    document.querySelectorAll('.btn-serving').forEach(btn => {
        const serving = parseInt(btn.dataset.serving);
        btn.classList.toggle('active', serving === currentServings);
    });
    
    // Re-display ingredients with adjusted amounts
    displayIngredients();
}

function displayIngredients() {
    const container = document.getElementById('ingredientsList');
    container.innerHTML = '';
    
    if (!currentRecipe) return;
    
    const ratio = currentServings / currentRecipe.servings;
    
    currentRecipe.ingredients.forEach(ingredient => {
        const adjustedAmount = ingredient.amount * ratio;
        const displayAmount = formatAmount(adjustedAmount);
        
        const ingredientItem = document.createElement('li');
        ingredientItem.className = 'ingredient-item';
        ingredientItem.innerHTML = `
            <input type="checkbox" class="ingredient-checkbox">
            <div class="ingredient-content">
                <div>
                    <span class="ingredient-amount">${displayAmount}</span>
                    <span class="ingredient-unit">${ingredient.unit}</span>
                    <span class="ingredient-name">${ingredient.name}</span>
                </div>
                ${ingredient.notes ? `<div class="ingredient-notes">${ingredient.notes}</div>` : ''}
            </div>
        `;
        
        container.appendChild(ingredientItem);
    });
}

function displayInstructions() {
    const container = document.getElementById('instructionsList');
    container.innerHTML = '';
    
    if (!currentRecipe) return;
    
    currentRecipe.instructions.forEach(instruction => {
        const stepElement = document.createElement('div');
        stepElement.className = 'instruction-step';
        stepElement.innerHTML = `
            <div class="step-number">${instruction.step}</div>
            <div class="step-content">
                <p class="step-text">${instruction.text}</p>
                ${instruction.duration ? `
                    <div class="step-duration">
                        <span>⏱️</span>
                        ${instruction.duration} minutes
                    </div>
                ` : ''}
            </div>
        `;
        
        container.appendChild(stepElement);
    });
}

function displayNutrition() {
    const container = document.getElementById('nutritionFacts');
    if (!currentRecipe) return;
    
    const nutrition = currentRecipe.nutrition;
    const ratio = currentServings / currentRecipe.servings;
    
    container.innerHTML = `
        <div class="nutrition-title">Nutrition Facts</div>
        <div class="nutrition-serving">Per serving (${currentServings} total)</div>
        <div class="nutrition-items">
            <div class="nutrition-item">
                <span class="nutrition-label">Calories</span>
                <span class="nutrition-value">${Math.round(nutrition.calories * ratio)}</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-label">Protein</span>
                <span class="nutrition-value">${Math.round(nutrition.protein * ratio)}g</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-label">Carbohydrates</span>
                <span class="nutrition-value">${Math.round(nutrition.carbs * ratio)}g</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-label">Fat</span>
                <span class="nutrition-value">${Math.round(nutrition.fat * ratio)}g</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-label">Fiber</span>
                <span class="nutrition-value">${Math.round(nutrition.fiber * ratio)}g</span>
            </div>
        </div>
    `;
}

function displayTags() {
    const container = document.getElementById('recipeTags');
    if (!currentRecipe) return;
    
    container.innerHTML = '';
    
    currentRecipe.tags.forEach(tag => {
        const tagElement = document.createElement('a');
        tagElement.className = 'recipe-tag';
        tagElement.href = `recipes.html?tag=${encodeURIComponent(tag)}`;
        tagElement.textContent = `#${tag}`;
        container.appendChild(tagElement);
    });
}

function setupEventListeners() {
    // Favorite button
    document.getElementById('favoriteBtn').addEventListener('click', function() {
        toggleFavorite(currentRecipe.id, this);
    });
    
    // Serving adjustments
    document.querySelectorAll('.serving-adjust').forEach(btn => {
        btn.addEventListener('click', function() {
            const change = parseInt(this.dataset.change);
            currentServings = Math.max(1, currentServings + change);
            updateServingsDisplay();
        });
    });
    
    // Quick serving buttons
    document.querySelectorAll('.btn-serving').forEach(btn => {
        btn.addEventListener('click', function() {
            currentServings = parseInt(this.dataset.serving);
            updateServingsDisplay();
        });
    });
    
    // Print button
    document.getElementById('printBtn').addEventListener('click', function() {
        window.print();
    });
    
    // Share button
    document.getElementById('shareBtn').addEventListener('click', shareRecipe);
    
    // Shopping list button
    document.getElementById('addToShopping').addEventListener('click', addToShoppingList);
    
    // Shopping list modal
    document.getElementById('closeShoppingModal').addEventListener('click', closeShoppingModal);
    document.getElementById('printShoppingList').addEventListener('click', printShoppingList);
    document.getElementById('clearShoppingList').addEventListener('click', clearShoppingList);
    
    // Close modal when clicking outside
    document.getElementById('shoppingModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeShoppingModal();
        }
    });
}

function shareRecipe() {
    if (navigator.share) {
        navigator.share({
            title: currentRecipe.name,
            text: currentRecipe.description,
            url: window.location.href,
        })
        .then(() => showNotification('Recipe shared successfully!', 'success'))
        .catch(() => showNotification('Failed to share recipe', 'error'));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href)
            .then(() => showNotification('Link copied to clipboard!', 'success'))
            .catch(() => showNotification('Failed to copy link', 'error'));
    }
}

function initializeShoppingList() {
    shoppingList = JSON.parse(localStorage.getItem('shopping-list') || '[]');
}

function addToShoppingList() {
    if (!currentRecipe) return;
    
    const ratio = currentServings / currentRecipe.servings;
    
    currentRecipe.ingredients.forEach(ingredient => {
        const adjustedAmount = ingredient.amount * ratio;
        const displayAmount = formatAmount(adjustedAmount);
        
        const shoppingItem = {
            id: `${currentRecipe.id}-${ingredient.name}`,
            name: ingredient.name,
            amount: displayAmount,
            unit: ingredient.unit,
            recipe: currentRecipe.name,
            checked: false
        };
        
        // Check if item already exists
        const existingIndex = shoppingList.findIndex(item => item.id === shoppingItem.id);
        
        if (existingIndex > -1) {
            // Update existing item
            shoppingList[existingIndex] = shoppingItem;
        } else {
            // Add new item
            shoppingList.push(shoppingItem);
        }
    });
    
    // Save to localStorage
    localStorage.setItem('shopping-list', JSON.stringify(shoppingList));
    
    showNotification('Ingredients added to shopping list!', 'success');
    displayShoppingList();
    openShoppingModal();
}

function displayShoppingList() {
    const container = document.getElementById('shoppingListItems');
    container.innerHTML = '';
    
    if (shoppingList.length === 0) {
        container.innerHTML = '<p>Your shopping list is empty.</p>';
        return;
    }
    
    shoppingList.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'shopping-item';
        itemElement.innerHTML = `
            <input type="checkbox" ${item.checked ? 'checked' : ''} 
                   onchange="toggleShoppingItem('${item.id}')">
            <div class="shopping-content">
                <div class="shopping-amount">${item.amount} ${item.unit}</div>
                <div class="shopping-name">${item.name}</div>
                <div class="shopping-recipe">From: ${item.recipe}</div>
            </div>
        `;
        container.appendChild(itemElement);
    });
}

function toggleShoppingItem(itemId) {
    const item = shoppingList.find(item => item.id === itemId);
    if (item) {
        item.checked = !item.checked;
        localStorage.setItem('shopping-list', JSON.stringify(shoppingList));
        displayShoppingList();
    }
}

function openShoppingModal() {
    displayShoppingList();
    document.getElementById('shoppingModal').classList.add('show');
}

function closeShoppingModal() {
    document.getElementById('shoppingModal').classList.remove('show');
}

function printShoppingList() {
    const printWindow = window.open('', '_blank');
    const items = shoppingList.filter(item => !item.checked);
    
    printWindow.document.write(`
        <html>
            <head>
                <title>Shopping List - RecipeFinder</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { color: #333; }
                    .shopping-item { margin: 10px 0; padding: 10px; border-bottom: 1px solid #eee; }
                    .shopping-amount { font-weight: bold; }
                    .shopping-recipe { font-size: 12px; color: #666; }
                </style>
            </head>
            <body>
                <h1>Shopping List</h1>
                <div class="shopping-list">
                    ${items.map(item => `
                        <div class="shopping-item">
                            <div class="shopping-amount">${item.amount} ${item.unit}</div>
                            <div class="shopping-name">${item.name}</div>
                            <div class="shopping-recipe">From: ${item.recipe}</div>
                        </div>
                    `).join('')}
                </div>
                <p>Generated by RecipeFinder on ${new Date().toLocaleDateString()}</p>
            </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

function clearShoppingList() {
    if (confirm('Are you sure you want to clear your entire shopping list?')) {
        shoppingList = [];
        localStorage.setItem('shopping-list', JSON.stringify(shoppingList));
        displayShoppingList();
        showNotification('Shopping list cleared', 'info');
    }
}

function loadRelatedRecipes() {
    const container = document.getElementById('relatedRecipes');
    if (!currentRecipe) return;
    
    // Get recipes with similar tags (excluding current recipe)
    const related = getAllRecipes()
        .filter(recipe => recipe.id !== currentRecipe.id)
        .filter(recipe => 
            recipe.tags.some(tag => currentRecipe.tags.includes(tag)) ||
            recipe.cuisine === currentRecipe.cuisine
        )
        .slice(0, 4);
    
    createRecipeGrid(related, container);
}

function addToRecentlyViewed(recipeId) {
    const recentlyViewed = JSON.parse(localStorage.getItem('recently-viewed') || '[]');
    
    // Remove if already exists
    const filtered = recentlyViewed.filter(id => id !== recipeId);
    
    // Add to beginning
    filtered.unshift(recipeId);
    
    // Keep only last 5
    const updated = filtered.slice(0, 5);
    
    localStorage.setItem('recently-viewed', JSON.stringify(updated));
}

// Make functions available globally
window.toggleShoppingItem = toggleShoppingItem;