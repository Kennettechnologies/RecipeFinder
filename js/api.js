// Mock API Service

class RecipeApiService {
    constructor() {
        this.baseUrl = 'https://api.recipefinder.com/v1';
        this.mockData = RECIPE_DATA;
    }
    
    async getRecipes(params = {}) {
        // Simulate API delay
        await this.delay(500);
        
        let recipes = [...this.mockData];
        
        // Apply filters
        if (params.search) {
            recipes = recipes.filter(recipe => 
                recipe.name.toLowerCase().includes(params.search.toLowerCase()) ||
                recipe.ingredients.some(ingredient => 
                    ingredient.name.toLowerCase().includes(params.search.toLowerCase())
                )
            );
        }
        
        if (params.category) {
            recipes = recipes.filter(recipe => 
                recipe.mealTypes.includes(params.category) ||
                recipe.cuisine.toLowerCase() === params.category.toLowerCase()
            );
        }
        
        if (params.difficulty) {
            recipes = recipes.filter(recipe => 
                recipe.difficulty === params.difficulty
            );
        }
        
        // Apply sorting
        if (params.sort) {
            switch (params.sort) {
                case 'name-asc':
                    recipes.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'name-desc':
                    recipes.sort((a, b) => b.name.localeCompare(a.name));
                    break;
                case 'time-asc':
                    recipes.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime));
                    break;
                case 'time-desc':
                    recipes.sort((a, b) => (b.prepTime + b.cookTime) - (a.prepTime + a.cookTime));
                    break;
                case 'rating':
                    recipes.sort((a, b) => b.rating - a.rating);
                    break;
            }
        }
        
        // Simulate pagination
        const page = params.page || 1;
        const limit = params.limit || 12;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedRecipes = recipes.slice(startIndex, endIndex);
        
        return {
            recipes: paginatedRecipes,
            total: recipes.length,
            page: page,
            totalPages: Math.ceil(recipes.length / limit)
        };
    }
    
    async getRecipe(id) {
        await this.delay(300);
        
        const recipe = this.mockData.find(r => r.id === id);
        if (!recipe) {
            throw new Error('Recipe not found');
        }
        
        return recipe;
    }
    
    async submitRecipe(recipeData) {
        await this.delay(1000);
        
        // In a real app, this would send data to the server
        const newRecipe = {
            id: 'api-' + Date.now(),
            ...recipeData,
            dateAdded: new Date().toISOString().split('T')[0],
            rating: 0,
            reviewCount: 0
        };
        
        this.mockData.unshift(newRecipe);
        
        return newRecipe;
    }
    
    async searchRecipes(query) {
        await this.delay(400);
        
        const results = this.mockData.filter(recipe => 
            recipe.name.toLowerCase().includes(query.toLowerCase()) ||
            recipe.ingredients.some(ingredient => 
                ingredient.name.toLowerCase().includes(query.toLowerCase())
            ) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        
        return results;
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global API instance
const recipeApi = new RecipeApiService();

// Update the recipes.js to use the API
/*
// In recipes.js, replace the existing loadRecipes function with:

async function loadRecipes() {
    showLoadingState();
    
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const params = {
            search: urlParams.get('search'),
            category: urlParams.get('category'),
            difficulty: urlParams.get('difficulty'),
            sort: document.getElementById('sortSelect')?.value,
            page: currentPage
        };
        
        const response = await recipeApi.getRecipes(params);
        displayRecipes(response.recipes);
        setupPagination(response.totalPages);
        updateStats(response.total);
        
    } catch (error) {
        showNotification('Failed to load recipes', 'error');
        console.error('Error loading recipes:', error);
    } finally {
        hideLoadingState();
    }
}
*/