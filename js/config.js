// Configuration constants
const CONFIG = {
    API: {
        BASE_URL: 'https://api.example.com/recipes', // Replace with actual API if available
        TIMEOUT: 10000
    },
    PAGINATION: {
        ITEMS_PER_PAGE: 12,
        VISIBLE_PAGES: 5
    },
    SEARCH: {
        DEBOUNCE_DELAY: 300,
        MIN_QUERY_LENGTH: 2
    },
    STORAGE_KEYS: {
        FAVORITES: 'recipe-favorites',
        RECENTLY_VIEWED: 'recently-viewed',
        RATINGS: 'recipe-ratings'
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}