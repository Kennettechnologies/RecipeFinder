// Meal Planning System
class MealPlanner {
    constructor() {
        this.storageKey = 'meal-plans';
        this.currentWeek = this.getCurrentWeek();
        this.plans = this.loadPlans();
        this.currentPlan = this.getCurrentPlan();
    }
    
    getCurrentWeek() {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Start Monday
        
        return {
            start: startOfWeek,
            end: new Date(startOfWeek.getTime() + 6 * 24 * 60 * 60 * 1000)
        };
    }
    
    formatWeekDisplay(week) {
        const options = { month: 'short', day: 'numeric' };
        return `${week.start.toLocaleDateString('en-US', options)} - ${week.end.toLocaleDateString('en-US', options)}`;
    }
    
    loadPlans() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Error loading meal plans:', error);
            return {};
        }
    }
    
    savePlans() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.plans));
            this.dispatchUpdateEvent();
        } catch (error) {
            console.error('Error saving meal plans:', error);
        }
    }
    
    getCurrentPlan() {
        const weekKey = this.currentWeek.start.toISOString().split('T')[0];
        if (!this.plans[weekKey]) {
            this.plans[weekKey] = this.createEmptyPlan();
            this.savePlans();
        }
        return this.plans[weekKey];
    }
    
    createEmptyPlan() {
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const meals = ['breakfast', 'lunch', 'dinner'];
        
        const plan = {};
        days.forEach(day => {
            plan[day] = {};
            meals.forEach(meal => {
                plan[day][meal] = null;
            });
        });
        
        return plan;
    }
    
    addMeal(day, meal, recipe) {
        this.currentPlan[day][meal] = {
            recipeId: recipe.id,
            name: recipe.name,
            prepTime: recipe.prepTime,
            cookTime: recipe.cookTime,
            servings: recipe.servings,
            image: recipe.image.small
        };
        
        this.savePlans();
        return true;
    }
    
    removeMeal(day, meal) {
        this.currentPlan[day][meal] = null;
        this.savePlans();
        return true;
    }
    
    clearPlan() {
        const weekKey = this.currentWeek.start.toISOString().split('T')[0];
        this.plans[weekKey] = this.createEmptyPlan();
        this.currentPlan = this.plans[weekKey];
        this.savePlans();
        return true;
    }
    
    navigateWeek(direction) {
        const days = direction * 7;
        this.currentWeek.start.setDate(this.currentWeek.start.getDate() + days);
        this.currentWeek.end.setDate(this.currentWeek.end.getDate() + days);
        this.currentPlan = this.getCurrentPlan();
        this.dispatchUpdateEvent();
    }
    
    getPlanStats() {
        let mealsPlanned = 0;
        let uniqueRecipes = new Set();
        let totalPrepTime = 0;
        let estimatedCost = 0;
        
        Object.values(this.currentPlan).forEach(day => {
            Object.values(day).forEach(meal => {
                if (meal) {
                    mealsPlanned++;
                    uniqueRecipes.add(meal.recipeId);
                    totalPrepTime += meal.prepTime + meal.cookTime;
                    // Simple cost estimation: $2 per serving
                    estimatedCost += meal.servings * 2;
                }
            });
        });
        
        return {
            mealsPlanned,
            uniqueRecipes: uniqueRecipes.size,
            totalPrepTime,
            estimatedCost
        };
    }
    
    generateShoppingList() {
        const ingredientsMap = new Map();
        
        Object.values(this.currentPlan).forEach(day => {
            Object.values(day).forEach(meal => {
                if (meal) {
                    const recipe = getRecipeById(meal.recipeId);
                    if (recipe) {
                        recipe.ingredients.forEach(ingredient => {
                            const key = `${ingredient.name}-${ingredient.unit}`.toLowerCase();
                            const existing = ingredientsMap.get(key);
                            
                            if (existing) {
                                existing.amount += ingredient.amount;
                            } else {
                                ingredientsMap.set(key, {
                                    name: ingredient.name,
                                    amount: ingredient.amount,
                                    unit: ingredient.unit,
                                    recipes: [recipe.name]
                                });
                            }
                        });
                    }
                }
            });
        });
        
        // Group by category (simplified)
        const categories = {
            produce: [],
            pantry: [],
            dairy: [],
            meat: [],
            other: []
        };
        
        ingredientsMap.forEach(ingredient => {
            // Simple categorization (in real app, use ingredient categories)
            let category = 'other';
            const name = ingredient.name.toLowerCase();
            
            if (name.includes('vegetable') || name.includes('fruit') || name.includes('herb')) {
                category = 'produce';
            } else if (name.includes('flour') || name.includes('sugar') || name.includes('spice')) {
                category = 'pantry';
            } else if (name.includes('milk') || name.includes('cheese') || name.includes('butter')) {
                category = 'dairy';
            } else if (name.includes('chicken') || name.includes('beef') || name.includes('fish')) {
                category = 'meat';
            }
            
            categories[category].push(ingredient);
        });
        
        return categories;
    }
    
    dispatchUpdateEvent() {
        window.dispatchEvent(new CustomEvent('mealPlanUpdated', {
            detail: { plan: this.currentPlan, week: this.currentWeek }
        }));
    }
}

// Global meal planner instance
const mealPlanner = new MealPlanner();

// Initialize meal planner page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('meal-plan.html')) {
        initializeMealPlanner();
    }
});

function initializeMealPlanner() {
    setupWeekNavigation();
    loadRecipesSidebar();
    renderMealPlan();
    setupDragAndDrop();
    setupEventListeners();
    updateStats();
}

function setupWeekNavigation() {
    const currentWeekElement = document.getElementById('currentWeek');
    const prevWeekBtn = document.getElementById('prevWeek');
    const nextWeekBtn = document.getElementById('nextWeek');
    
    // Set initial week display
    currentWeekElement.textContent = mealPlanner.formatWeekDisplay(mealPlanner.currentWeek);
    
    prevWeekBtn.addEventListener('click', function() {
        mealPlanner.navigateWeek(-1);
        currentWeekElement.textContent = mealPlanner.formatWeekDisplay(mealPlanner.currentWeek);
        renderMealPlan();
        updateStats();
    });
    
    nextWeekBtn.addEventListener('click', function() {
        mealPlanner.navigateWeek(1);
        currentWeekElement.textContent = mealPlanner.formatWeekDisplay(mealPlanner.currentWeek);
        renderMealPlan();
        updateStats();
    });
}

function loadRecipesSidebar() {
    const recipesList = document.getElementById('recipesList');
    const allRecipes = getAllRecipes();
    
    recipesList.innerHTML = '';
    
    allRecipes.forEach(recipe => {
        const recipeItem = document.createElement('div');
        recipeItem.className = 'plan-recipe-item';
        recipeItem.draggable = true;
        recipeItem.dataset.recipeId = recipe.id;
        
        recipeItem.innerHTML = `
            <h4>${recipe.name}</h4>
            <div class="recipe-meta-small">
                <span>${formatTime(recipe.prepTime + recipe.cookTime)}</span>
                <span>${formatDifficulty(recipe.difficulty)}</span>
            </div>
        `;
        
        recipesList.appendChild(recipeItem);
    });
    
    // Add search functionality
    const searchInput = document.getElementById('recipeSearch');
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const items = recipesList.querySelectorAll('.plan-recipe-item');
        
        items.forEach(item => {
            const recipeName = item.querySelector('h4').textContent.toLowerCase();
            item.style.display = recipeName.includes(searchTerm) ? 'block' : 'none';
        });
    });
}

function renderMealPlan() {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const meals = ['breakfast', 'lunch', 'dinner'];
    
    meals.forEach(meal => {
        days.forEach(day => {
            const cell = document.querySelector(`[data-day="${day}"][data-meal="${meal}"]`);
            cell.innerHTML = '';
            cell.className = 'day-cell';
            
            const mealData = mealPlanner.currentPlan[day][meal];
            
            if (mealData) {
                const mealCard = createMealCard(mealData, day, meal);
                cell.appendChild(mealCard);
                cell.classList.remove('empty');
            } else {
                cell.classList.add('empty');
            }
        });
    });
}

function createMealCard(mealData, day, meal) {
    const card = document.createElement('div');
    card.className = 'meal-card';
    card.innerHTML = `
        <div>
            <h4 title="${mealData.name}">${mealData.name}</h4>
            <div class="meal-card-meta">
                <span>${formatTime(mealData.prepTime + mealData.cookTime)}</span>
                <span>${mealData.servings} servings</span>
            </div>
        </div>
        <div class="meal-card-actions">
            <button class="meal-card-btn view-recipe" data-recipe-id="${mealData.recipeId}">View</button>
            <button class="meal-card-btn remove-meal" data-day="${day}" data-meal="${meal}">Remove</button>
        </div>
    `;
    
    // Add event listeners
    card.querySelector('.view-recipe').addEventListener('click', function() {
        window.location.href = `recipe-detail.html?id=${mealData.recipeId}`;
    });
    
    card.querySelector('.remove-meal').addEventListener('click', function() {
        const day = this.dataset.day;
        const meal = this.dataset.meal;
        mealPlanner.removeMeal(day, meal);
        renderMealPlan();
        updateStats();
        showNotification('Meal removed from plan', 'info');
    });
    
    return card;
}

function setupDragAndDrop() {
    // Setup draggable recipes
    document.querySelectorAll('.plan-recipe-item').forEach(item => {
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.dataset.recipeId);
            this.classList.add('dragging');
        });
        
        item.addEventListener('dragend', function() {
            this.classList.remove('dragging');
        });
    });
    
    // Setup drop zones
    document.querySelectorAll('.day-cell').forEach(cell => {
        cell.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        cell.addEventListener('dragleave', function() {
            this.classList.remove('drag-over');
        });
        
        cell.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            
            const recipeId = e.dataTransfer.getData('text/plain');
            const recipe = getRecipeById(recipeId);
            const day = this.dataset.day;
            const meal = this.dataset.meal;
            
            if (recipe) {
                mealPlanner.addMeal(day, meal, recipe);
                renderMealPlan();
                updateStats();
                showNotification(`${recipe.name} added to ${day} ${meal}`, 'success');
            }
        });
    });
}

function setupEventListeners() {
    // Clear plan button
    document.getElementById('clearPlan').addEventListener('click', function() {
        if (confirm('Are you sure you want to clear the entire meal plan for this week?')) {
            mealPlanner.clearPlan();
            renderMealPlan();
            updateStats();
            showNotification('Meal plan cleared', 'info');
        }
    });
    
    // Generate shopping list
    document.getElementById('generateShoppingList').addEventListener('click', function() {
        generateShoppingList();
    });
    
    // Print plan
    document.getElementById('printPlan').addEventListener('click', function() {
        window.print();
    });
    
    // Shopping list modal
    document.getElementById('closeShoppingModal').addEventListener('click', closeShoppingModal);
    document.getElementById('printShoppingList').addEventListener('click', printShoppingList);
    
    // Close modal when clicking outside
    document.getElementById('shoppingListModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeShoppingModal();
        }
    });
}

function updateStats() {
    const stats = mealPlanner.getPlanStats();
    
    document.getElementById('mealsPlanned').textContent = stats.mealsPlanned;
    document.getElementById('uniqueRecipes').textContent = stats.uniqueRecipes;
    document.getElementById('totalPrepTime').textContent = formatTime(stats.totalPrepTime);
    document.getElementById('estimatedCost').textContent = `$${stats.estimatedCost}`;
}

function generateShoppingList() {
    const categories = mealPlanner.generateShoppingList();
    const container = document.getElementById('shoppingListSections');
    
    container.innerHTML = '';
    
    Object.entries(categories).forEach(([category, items]) => {
        if (items.length > 0) {
            const section = document.createElement('div');
            section.className = 'shopping-section';
            
            const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
            section.innerHTML = `<h4>${categoryName}</h4>`;
            
            const itemsList = document.createElement('div');
            itemsList.className = 'shopping-items';
            
            items.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'shopping-item';
                itemElement.innerHTML = `
                    <input type="checkbox">
                    <div class="shopping-content">
                        <div class="shopping-amount">${formatAmount(item.amount)} ${item.unit}</div>
                        <div class="shopping-name">${item.name}</div>
                        <div class="shopping-recipe">Used in: ${item.recipes.join(', ')}</div>
                    </div>
                `;
                itemsList.appendChild(itemElement);
            });
            
            section.appendChild(itemsList);
            container.appendChild(section);
        }
    });
    
    openShoppingModal();
}

function openShoppingModal() {
    document.getElementById('shoppingListModal').classList.add('show');
}

function closeShoppingModal() {
    document.getElementById('shoppingListModal').classList.remove('show');
}

// Add this function to js/meal-plan.js
function setupShoppingListScroll() {
    const shoppingSections = document.getElementById('shoppingListSections');
    if (shoppingSections) {
        // Check if content is scrollable
        const isScrollable = shoppingSections.scrollWidth > shoppingSections.clientWidth;
        
        if (isScrollable) {
            // Add scroll indicator
            const scrollHint = document.createElement('div');
            scrollHint.className = 'scroll-hint';
            scrollHint.textContent = '← Scroll →';
            shoppingSections.parentNode.style.position = 'relative';
            shoppingSections.parentNode.appendChild(scrollHint);
            
            // Remove hint after user starts scrolling
            shoppingSections.addEventListener('scroll', function() {
                scrollHint.style.opacity = '0';
                setTimeout(() => {
                    if (scrollHint.parentNode) {
                        scrollHint.parentNode.removeChild(scrollHint);
                    }
                }, 300);
            }, { once: true });
        }
    }
}

// Then call this function after generating the shopping list
function generateShoppingList() {
    const categories = mealPlanner.generateShoppingList();
    const container = document.getElementById('shoppingListSections');
    
    container.innerHTML = '';
    
    Object.entries(categories).forEach(([category, items]) => {
        if (items.length > 0) {
            const section = document.createElement('div');
            section.className = 'shopping-section';
            
            const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
            section.innerHTML = `<h4>${categoryName}</h4>`;
            
            const itemsList = document.createElement('div');
            itemsList.className = 'shopping-items';
            
            items.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'shopping-item';
                itemElement.innerHTML = `
                    <input type="checkbox">
                    <div class="shopping-content">
                        <div class="shopping-amount">${formatAmount(item.amount)} ${item.unit}</div>
                        <div class="shopping-name">${item.name}</div>
                        <div class="shopping-recipe">Used in: ${item.recipes.join(', ')}</div>
                    </div>
                `;
                itemsList.appendChild(itemElement);
            });
            
            section.appendChild(itemsList);
            container.appendChild(section);
        }
    });
    
    // Setup horizontal scrolling
    setupShoppingListScroll();
    
    openShoppingModal();
}

function printShoppingList() {
    const printWindow = window.open('', '_blank');
    const categories = mealPlanner.generateShoppingList();
    
    let html = `
        <html>
            <head>
                <title>Weekly Shopping List - RecipeFinder</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { color: #333; text-align: center; }
                    .category { margin: 20px 0; }
                    .category h2 { color: #E85D2D; border-bottom: 2px solid #E85D2D; padding-bottom: 5px; }
                    .item { margin: 10px 0; padding: 10px; border-bottom: 1px solid #eee; }
                    .amount { font-weight: bold; }
                    .recipes { font-size: 12px; color: #666; }
                </style>
            </head>
            <body>
                <h1>Weekly Shopping List</h1>
                <p>Generated on ${new Date().toLocaleDateString()}</p>
    `;
    
    Object.entries(categories).forEach(([category, items]) => {
        if (items.length > 0) {
            const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
            html += `<div class="category"><h2>${categoryName}</h2>`;
            
            items.forEach(item => {
                html += `
                    <div class="item">
                        <div class="amount">${formatAmount(item.amount)} ${item.unit}</div>
                        <div class="name">${item.name}</div>
                        <div class="recipes">Used in: ${item.recipes.join(', ')}</div>
                    </div>
                `;
            });
            
            html += '</div>';
        }
    });
    
    html += `
                <p>Happy cooking! 🍳</p>
            </body>
        </html>
    `;
    
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
}