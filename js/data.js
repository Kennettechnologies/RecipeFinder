// Mock recipe data - In a real app, this would come from an API
const RECIPE_DATA = [
    {
        id: '1',
        name: 'Classic Spaghetti Carbonara',
        slug: 'classic-spaghetti-carbonara',
        description: 'A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.',
        image: {
            small: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop',
            large: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=600&fit=crop',
            alt: 'Creamy spaghetti carbonara on a white plate'
        },
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        difficulty: 'medium',
        cuisine: 'Italian',
        mealTypes: ['dinner', 'lunch'],
        dietary: [],
        ingredients: [
            { name: 'Spaghetti', amount: 400, unit: 'g' },
            { name: 'Pancetta', amount: 150, unit: 'g', notes: 'diced' },
            { name: 'Eggs', amount: 3, unit: 'large' },
            { name: 'Parmesan cheese', amount: 100, unit: 'g', notes: 'freshly grated' },
            { name: 'Black pepper', amount: 1, unit: 'tsp', notes: 'freshly ground' },
            { name: 'Salt', amount: 1, unit: 'tsp' }
        ],
        instructions: [
            {
                step: 1,
                text: 'Bring a large pot of salted water to boil and cook spaghetti according to package instructions until al dente.',
                duration: 10
            },
            {
                step: 2,
                text: 'While pasta cooks, heat a large pan over medium heat. Add pancetta and cook until crispy, about 5-7 minutes.'
            },
            {
                step: 3,
                text: 'In a bowl, whisk together eggs, grated Parmesan, and black pepper.'
            },
            {
                step: 4,
                text: 'Reserve 1 cup of pasta water before draining. Drain pasta and immediately add to the pan with pancetta.'
            },
            {
                step: 5,
                text: 'Remove pan from heat. Quickly pour egg mixture over pasta, tossing continuously. Add pasta water as needed to create a creamy sauce.'
            },
            {
                step: 6,
                text: 'Serve immediately with extra Parmesan and black pepper.'
            }
        ],
        nutrition: {
            calories: 450,
            protein: 20,
            carbs: 55,
            fat: 15,
            fiber: 3
        },
        tags: ['pasta', 'italian', 'comfort-food', 'quick'],
        author: 'Chef Marco',
        dateAdded: '2025-01-15',
        rating: 4.8,
        reviewCount: 124
    },
    {
        id: '2',
        name: 'Avocado Toast with Poached Eggs',
        slug: 'avocado-toast-poached-eggs',
        description: 'A healthy and delicious breakfast featuring creamy avocado and perfectly poached eggs.',
        image: {
            small: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&h=300&fit=crop',
            large: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&h=600&fit=crop',
            alt: 'Avocado toast with poached eggs on a wooden board'
        },
        prepTime: 10,
        cookTime: 5,
        servings: 2,
        difficulty: 'easy',
        cuisine: 'International',
        mealTypes: ['breakfast', 'brunch'],
        dietary: ['vegetarian'],
        ingredients: [
            { name: 'Sourdough bread', amount: 2, unit: 'slices' },
            { name: 'Ripe avocados', amount: 1, unit: 'large' },
            { name: 'Eggs', amount: 2, unit: 'large' },
            { name: 'Lemon juice', amount: 1, unit: 'tbsp' },
            { name: 'Red pepper flakes', amount: 0.5, unit: 'tsp' },
            { name: 'Salt', amount: 0.5, unit: 'tsp' },
            { name: 'Black pepper', amount: 0.25, unit: 'tsp' }
        ],
        instructions: [
            {
                step: 1,
                text: 'Toast bread slices until golden and crispy.'
            },
            {
                step: 2,
                text: 'Mash avocado with lemon juice, salt, and pepper in a small bowl.'
            },
            {
                step: 3,
                text: 'Poach eggs: Bring water to simmer in a pan, add vinegar, swirl water and gently add eggs. Cook 3-4 minutes.'
            },
            {
                step: 4,
                text: 'Spread mashed avocado on toast, top with poached eggs, and sprinkle with red pepper flakes.'
            }
        ],
        nutrition: {
            calories: 320,
            protein: 15,
            carbs: 25,
            fat: 20,
            fiber: 8
        },
        tags: ['breakfast', 'healthy', 'quick', 'vegetarian'],
        author: 'Chef Sarah',
        dateAdded: '2025-01-10',
        rating: 4.6,
        reviewCount: 89
    },
    {
        id: '3',
        name: 'Chicken Tikka Masala',
        slug: 'chicken-tikka-masala',
        description: 'Tender chicken in a rich and creamy tomato sauce with aromatic Indian spices.',
        image: {
            small: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
            large: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop',
            alt: 'Chicken tikka masala in a bowl with rice'
        },
        prepTime: 30,
        cookTime: 40,
        servings: 4,
        difficulty: 'medium',
        cuisine: 'Indian',
        mealTypes: ['dinner'],
        dietary: [],
        ingredients: [
            { name: 'Chicken breast', amount: 500, unit: 'g', notes: 'cubed' },
            { name: 'Yogurt', amount: 150, unit: 'ml' },
            { name: 'Tomato puree', amount: 400, unit: 'ml' },
            { name: 'Heavy cream', amount: 200, unit: 'ml' },
            { name: 'Onion', amount: 1, unit: 'large', notes: 'finely chopped' },
            { name: 'Garlic', amount: 4, unit: 'cloves', notes: 'minced' },
            { name: 'Ginger', amount: 2, unit: 'tbsp', notes: 'grated' },
            { name: 'Garam masala', amount: 2, unit: 'tsp' },
            { name: 'Paprika', amount: 1, unit: 'tsp' },
            { name: 'Turmeric', amount: 1, unit: 'tsp' },
            { name: 'Cumin', amount: 1, unit: 'tsp' }
        ],
        instructions: [
            {
                step: 1,
                text: 'Marinate chicken in yogurt and half the spices for at least 2 hours, preferably overnight.'
            },
            {
                step: 2,
                text: 'Heat oil in a large pan and cook onions until golden. Add garlic and ginger, cook for 1 minute.'
            },
            {
                step: 3,
                text: 'Add remaining spices and cook until fragrant, about 30 seconds.'
            },
            {
                step: 4,
                text: 'Add tomato puree and simmer for 10 minutes.'
            },
            {
                step: 5,
                text: 'Add chicken and cook until no longer pink, about 15 minutes.'
            },
            {
                step: 6,
                text: 'Stir in cream and simmer for 5 more minutes. Serve with rice or naan.'
            }
        ],
        nutrition: {
            calories: 380,
            protein: 35,
            carbs: 12,
            fat: 22,
            fiber: 3
        },
        tags: ['indian', 'curry', 'spicy', 'comfort-food'],
        author: 'Chef Raj',
        dateAdded: '2025-01-08',
        rating: 4.9,
        reviewCount: 203
    },
    {
        id: '4',
        name: 'Chocolate Chip Cookies',
        slug: 'chocolate-chip-cookies',
        description: 'Classic soft and chewy chocolate chip cookies that are perfect any time of day.',
        image: {
            small: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop',
            large: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&h=600&fit=crop',
            alt: 'Stack of chocolate chip cookies on a plate'
        },
        prepTime: 15,
        cookTime: 12,
        servings: 24,
        difficulty: 'easy',
        cuisine: 'American',
        mealTypes: ['dessert', 'snack'],
        dietary: ['vegetarian'],
        ingredients: [
            { name: 'All-purpose flour', amount: 280, unit: 'g' },
            { name: 'Butter', amount: 225, unit: 'g', notes: 'softened' },
            { name: 'Brown sugar', amount: 200, unit: 'g' },
            { name: 'White sugar', amount: 100, unit: 'g' },
            { name: 'Eggs', amount: 2, unit: 'large' },
            { name: 'Chocolate chips', amount: 300, unit: 'g' },
            { name: 'Vanilla extract', amount: 2, unit: 'tsp' },
            { name: 'Baking soda', amount: 1, unit: 'tsp' },
            { name: 'Salt', amount: 1, unit: 'tsp' }
        ],
        instructions: [
            {
                step: 1,
                text: 'Preheat oven to 350°F (175°C). Line baking sheets with parchment paper.'
            },
            {
                step: 2,
                text: 'Cream together butter and sugars until light and fluffy.'
            },
            {
                step: 3,
                text: 'Beat in eggs one at a time, then add vanilla.'
            },
            {
                step: 4,
                text: 'In separate bowl, whisk flour, baking soda, and salt. Gradually mix into wet ingredients.'
            },
            {
                step: 5,
                text: 'Stir in chocolate chips.'
            },
            {
                step: 6,
                text: 'Drop rounded tablespoons of dough onto baking sheets. Bake 10-12 minutes until edges are golden.'
            },
            {
                step: 7,
                text: 'Cool on baking sheet for 5 minutes before transferring to wire rack.'
            }
        ],
        nutrition: {
            calories: 180,
            protein: 2,
            carbs: 25,
            fat: 8,
            fiber: 1
        },
        tags: ['dessert', 'cookies', 'baking', 'sweet'],
        author: 'Chef Maria',
        dateAdded: '2025-01-05',
        rating: 4.7,
        reviewCount: 156
    }
];

// Get all recipes
function getAllRecipes() {
    return RECIPE_DATA;
}

// Get featured recipes (first 4 for demo)
function getFeaturedRecipes() {
    return RECIPE_DATA.slice(0, 4);
}

// Get recipe by ID
function getRecipeById(id) {
    return RECIPE_DATA.find(recipe => recipe.id === id);
}

// Get recipe by slug
function getRecipeBySlug(slug) {
    return RECIPE_DATA.find(recipe => recipe.slug === slug);
}

// Search recipes
function searchRecipes(query) {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) return RECIPE_DATA;

    return RECIPE_DATA.filter(recipe => {
        const nameMatch = recipe.name.toLowerCase().includes(searchTerm);
        const ingredientMatch = recipe.ingredients.some(ingredient =>
            ingredient.name.toLowerCase().includes(searchTerm)
        );
        const tagMatch = recipe.tags.some(tag =>
            tag.toLowerCase().includes(searchTerm)
        );
        const descriptionMatch = recipe.description.toLowerCase().includes(searchTerm);

        return nameMatch || ingredientMatch || tagMatch || descriptionMatch;
    });
}

// Filter recipes by category/tag
function filterRecipesByTag(tag) {
    return RECIPE_DATA.filter(recipe => 
        recipe.tags.includes(tag) || 
        recipe.mealTypes.includes(tag) ||
        recipe.cuisine.toLowerCase() === tag.toLowerCase()
    );
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getAllRecipes,
        getFeaturedRecipes,
        getRecipeById,
        getRecipeBySlug,
        searchRecipes,
        filterRecipesByTag,
        RECIPE_DATA
    };
}


function getUserRecipes() {
    try {
        const stored = localStorage.getItem('user-recipes');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        return [];
    }
}

function getAllRecipes() {
    const defaultRecipes = RECIPE_DATA;
    const userRecipes = getUserRecipes();
    return [...userRecipes, ...defaultRecipes];
}