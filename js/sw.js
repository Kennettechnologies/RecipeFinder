// Service Worker for RecipeFinder

const CACHE_NAME = 'recipe-finder-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/recipes.html',
    '/recipe-detail.html',
    '/about.html',
    '/submit-recipe.html',
    '/login.html',
    '/meal-plan.html',
    '/css/variables.css',
    '/css/reset.css',
    '/css/base.css',
    '/css/components.css',
    '/css/layout.css',
    '/css/home.css',
    '/css/recipes.css',
    '/css/recipe-detail.css',
    '/css/about.css',
    '/css/submit-recipe.css',
    '/css/auth.css',
    '/css/meal-plan.css',
    '/js/config.js',
    '/js/data.js',
    '/js/utils.js',
    '/js/components.js',
    '/js/home.js',
    '/js/recipes.js',
    '/js/recipe-detail.js',
    '/js/about.js',
    '/js/submit-recipe.js',
    '/js/auth.js',
    '/js/login.js',
    '/js/meal-plan.js',
    '/js/api.js',
    '/js/ratings.js'
];

// Install event
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached version or fetch from network
                return response || fetch(event.request);
            })
    );
});

// Activate event
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});