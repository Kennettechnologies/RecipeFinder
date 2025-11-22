// Internationalization System

class I18n {
    constructor() {
        this.currentLang = this.getBrowserLanguage();
        this.translations = {
            en: {
                // Navigation
                'nav.home': 'Home',
                'nav.recipes': 'Recipes',
                'nav.mealPlanner': 'Meal Planner',
                'nav.submitRecipe': 'Submit Recipe',
                'nav.about': 'About',
                'nav.login': 'Login',
                'nav.logout': 'Logout',
                'nav.profile': 'Profile',
                
                // Homepage
                'hero.title': 'Discover Amazing Recipes',
                'hero.subtitle': 'Find your next favorite meal from our collection of delicious, tried-and-tested recipes',
                'hero.searchPlaceholder': 'Search recipes, ingredients, or keywords...',
                'featured.title': 'Featured Recipes',
                'categories.title': 'Browse by Category',
                
                // Recipes
                'recipes.all': 'All Recipes',
                'recipes.search': 'Search recipes...',
                'recipes.filters': 'Filters',
                'recipes.sort': 'Sort by',
                'recipes.sort.newest': 'Newest First',
                'recipes.sort.nameAsc': 'Name (A-Z)',
                'recipes.sort.nameDesc': 'Name (Z-A)',
                'recipes.sort.timeAsc': 'Shortest Time',
                'recipes.sort.timeDesc': 'Longest Time',
                'recipes.sort.rating': 'Highest Rated',
                
                // Common
                'time.minutes': 'minutes',
                'time.hours': 'hours',
                'servings': 'servings',
                'difficulty.easy': 'Easy',
                'difficulty.medium': 'Medium',
                'difficulty.hard': 'Hard',
                'button.viewRecipe': 'View Recipe',
                'button.addToFavorites': 'Add to Favorites',
                'button.removeFromFavorites': 'Remove from Favorites',
                
                // Recipe Detail
                'detail.prepTime': 'Prep time',
                'detail.cookTime': 'Cook time',
                'detail.totalTime': 'Total time',
                'detail.ingredients': 'Ingredients',
                'detail.instructions': 'Instructions',
                'detail.nutrition': 'Nutrition Information',
                'detail.tags': 'Tags',
                'detail.adjustServings': 'Adjust servings',
                'detail.printRecipe': 'Print Recipe',
                'detail.shareRecipe': 'Share',
                'detail.addToShoppingList': 'Add to Shopping List',
                
                // Meal Planner
                'mealPlan.weekly': 'Weekly Meal Planner',
                'mealPlan.generateList': 'Generate Shopping List',
                'mealPlan.clearPlan': 'Clear Plan',
                'mealPlan.printPlan': 'Print Plan',
                
                // Auth
                'auth.login': 'Login',
                'auth.register': 'Register',
                'auth.email': 'Email',
                'auth.password': 'Password',
                'auth.fullName': 'Full Name',
                'auth.username': 'Username',
                
                // Messages
                'message.recipeAdded': 'Recipe added to favorites',
                'message.recipeRemoved': 'Recipe removed from favorites',
                'message.shoppingListGenerated': 'Shopping list generated successfully'

                // Auth
                'auth.welcomeBack': 'Welcome Back',
                'auth.signIn': 'Sign in to your account',
                'auth.email': 'Email',
                'auth.emailPlaceholder': 'Enter your email',
                'auth.password': 'Password', 
                'auth.passwordPlaceholder': 'Enter your password',
                'auth.createAccount': 'Create Account',
                'auth.joinCommunity': 'Join our cooking community',
                'auth.fullName': 'Full Name',
                'auth.username': 'Username',
                'auth.register': 'Register',
    
               // User menu
                'nav.profile': 'Profile',
                'nav.myRecipes': 'My Recipes',
                'nav.logout': 'Logout'

            },
            es: {
                // Spanish translations
                'nav.home': 'Inicio',
                'nav.recipes': 'Recetas',
                'nav.mealPlanner': 'Planificador de Comidas',
                'nav.submitRecipe': 'Enviar Receta',
                'nav.about': 'Acerca de',
                'nav.login': 'Iniciar Sesión',
                'nav.logout': 'Cerrar Sesión',
                'nav.profile': 'Perfil',
                
                'hero.title': 'Descubre Recetas Increíbles',
                'hero.subtitle': 'Encuentra tu próxima comida favorita en nuestra colección de recetas deliciosas y probadas',
                'hero.searchPlaceholder': 'Buscar recetas, ingredientes o palabras clave...',
                'featured.title': 'Recetas Destacadas',
                'categories.title': 'Explorar por Categoría',
                
                // ... more translations
            }
            // Add more languages as needed
        };
    }
    
    getBrowserLanguage() {
        const lang = navigator.language || navigator.userLanguage;
        return lang.split('-')[0]; // Get base language
    }
    
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('preferred-language', lang);
            this.updatePage();
        }
    }
    
    t(key) {
        const translation = this.translations[this.currentLang];
        return translation[key] || this.translations['en'][key] || key;
    }
    
    updatePage() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });
        
        // Update all placeholder elements with data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
    }
}

// Global i18n instance
const i18n = new I18n();

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    i18n.updatePage();
    
    // Add language switcher to navigation if needed
    addLanguageSwitcher();
});

function addLanguageSwitcher() {
    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
        const languageSwitcher = document.createElement('select');
        languageSwitcher.className = 'language-switcher';
        languageSwitcher.innerHTML = `
            <option value="en">English</option>
            <option value="es">Español</option>
        `;
        languageSwitcher.value = i18n.currentLang;
        languageSwitcher.addEventListener('change', function() {
            i18n.setLanguage(this.value);
        });
        
        navActions.appendChild(languageSwitcher);
    }
}