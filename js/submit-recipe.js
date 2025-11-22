// Recipe Submission System

document.addEventListener('DOMContentLoaded', function() {
    initializeRecipeForm();
});

function initializeRecipeForm() {
    setupIngredientManagement();
    setupInstructionManagement();
    setupFormSubmission();
    setupPreview();
}

function setupIngredientManagement() {
    const container = document.getElementById('ingredientsContainer');
    const addButton = document.getElementById('addIngredient');
    
    addButton.addEventListener('click', function() {
        addIngredientField();
    });
    
    // Initial ingredient field is already present, so we set up its remove button
    setupRemoveButtons(container, '.btn-remove-ingredient');
}

function addIngredientField() {
    const container = document.getElementById('ingredientsContainer');
    const ingredientDiv = document.createElement('div');
    ingredientDiv.className = 'ingredient-item';
    ingredientDiv.innerHTML = `
        <input type="text" class="ingredient-amount" placeholder="Amount" required>
        <input type="text" class="ingredient-unit" placeholder="Unit" required>
        <input type="text" class="ingredient-name" placeholder="Ingredient name" required>
        <input type="text" class="ingredient-notes" placeholder="Notes (optional)">
        <button type="button" class="btn-remove-ingredient">Remove</button>
    `;
    container.appendChild(ingredientDiv);
    setupRemoveButtons(container, '.btn-remove-ingredient');
}

function setupInstructionManagement() {
    const container = document.getElementById('instructionsContainer');
    const addButton = document.getElementById('addInstruction');
    
    addButton.addEventListener('click', function() {
        addInstructionField();
    });
    
    setupRemoveButtons(container, '.btn-remove-instruction');
}

function addInstructionField() {
    const container = document.getElementById('instructionsContainer');
    const instructionDiv = document.createElement('div');
    instructionDiv.className = 'instruction-item';
    instructionDiv.innerHTML = `
        <textarea class="instruction-text" placeholder="Describe this step..." required></textarea>
        <input type="number" class="instruction-duration" placeholder="Duration (minutes, optional)">
        <button type="button" class="btn-remove-instruction">Remove</button>
    `;
    container.appendChild(instructionDiv);
    setupRemoveButtons(container, '.btn-remove-instruction');
}

function setupRemoveButtons(container, selector) {
    container.querySelectorAll(selector).forEach(button => {
        button.addEventListener('click', function() {
            if (container.querySelectorAll(selector).length > 1) {
                this.closest('.ingredient-item, .instruction-item').remove();
            } else {
                showNotification('You need at least one item', 'error');
            }
        });
    });
}

function setupFormSubmission() {
    const form = document.getElementById('recipeForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            submitRecipe();
        }
    });
}

function setupPreview() {
    const previewBtn = document.getElementById('previewBtn');
    const closePreviewBtn = document.getElementById('closePreviewModal');
    const editRecipeBtn = document.getElementById('editRecipe');
    const confirmSubmitBtn = document.getElementById('confirmSubmit');
    const previewModal = document.getElementById('previewModal');
    
    previewBtn.addEventListener('click', function() {
        if (validateForm()) {
            generatePreview();
            previewModal.classList.add('show');
        }
    });
    
    closePreviewBtn.addEventListener('click', function() {
        previewModal.classList.remove('show');
    });
    
    editRecipeBtn.addEventListener('click', function() {
        previewModal.classList.remove('show');
    });
    
    confirmSubmitBtn.addEventListener('click', function() {
        submitRecipe();
        previewModal.classList.remove('show');
    });
    
    // Close modal when clicking outside
    previewModal.addEventListener('click', function(e) {
        if (e.target === this) {
            previewModal.classList.remove('show');
        }
    });
}

function validateForm() {
    const requiredFields = [
        'recipeName', 'recipeDescription', 'prepTime', 'cookTime', 'servings', 'difficulty'
    ];
    
    for (let field of requiredFields) {
        const element = document.getElementById(field);
        if (!element.value.trim()) {
            showNotification(`Please fill in the ${element.labels[0].textContent}`, 'error');
            element.focus();
            return false;
        }
    }
    
    // Check ingredients
    const ingredients = getIngredientsData();
    if (ingredients.length === 0) {
        showNotification('Please add at least one ingredient', 'error');
        return false;
    }
    
    // Check instructions
    const instructions = getInstructionsData();
    if (instructions.length === 0) {
        showNotification('Please add at least one instruction step', 'error');
        return false;
    }
    
    return true;
}

function getIngredientsData() {
    const ingredients = [];
    document.querySelectorAll('.ingredient-item').forEach(item => {
        const amount = item.querySelector('.ingredient-amount').value;
        const unit = item.querySelector('.ingredient-unit').value;
        const name = item.querySelector('.ingredient-name').value;
        const notes = item.querySelector('.ingredient-notes').value;
        
        if (amount && unit && name) {
            ingredients.push({
                amount: parseFloat(amount) || amount,
                unit: unit.trim(),
                name: name.trim(),
                notes: notes.trim()
            });
        }
    });
    return ingredients;
}

function getInstructionsData() {
    const instructions = [];
    document.querySelectorAll('.instruction-item').forEach((item, index) => {
        const text = item.querySelector('.instruction-text').value;
        const duration = item.querySelector('.instruction-duration').value;
        
        if (text) {
            instructions.push({
                step: index + 1,
                text: text.trim(),
                duration: duration ? parseInt(duration) : undefined
            });
        }
    });
    return instructions;
}

function generatePreview() {
    const previewContainer = document.getElementById('recipePreview');
    
    const formData = getFormData();
    
    previewContainer.innerHTML = `
        <div class="preview-recipe">
            <h1>${formData.name}</h1>
            <div class="recipe-meta">
                <span>⏱️ ${formatTime(formData.prepTime + formData.cookTime)}</span>
                <span>👥 ${formData.servings} servings</span>
                <span>${formatDifficulty(formData.difficulty)}</span>
                ${formData.cuisine ? `<span>📍 ${formData.cuisine}</span>` : ''}
            </div>
            <p class="recipe-description">${formData.description}</p>
            
            <div class="preview-ingredients">
                <h3>Ingredients</h3>
                <ul>
                    ${formData.ingredients.map(ingredient => `
                        <li>
                            <strong>${ingredient.amount} ${ingredient.unit}</strong> 
                            ${ingredient.name}
                            ${ingredient.notes ? `(${ingredient.notes})` : ''}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="preview-instructions">
                <h3>Instructions</h3>
                ${formData.instructions.map(instruction => `
                    <div class="instruction-step">
                        <div class="instruction-number">${instruction.step}</div>
                        <div class="instruction-text">
                            <p>${instruction.text}</p>
                            ${instruction.duration ? `<div class="step-duration">⏱️ ${instruction.duration} minutes</div>` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            ${formData.tags.length > 0 ? `
                <div class="preview-tags">
                    <h3>Tags</h3>
                    <div class="recipe-tags">
                        ${formData.tags.map(tag => `<span class="recipe-tag">#${tag}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function getFormData() {
    const mealTypes = Array.from(document.querySelectorAll('input[name="mealTypes"]:checked'))
        .map(cb => cb.value);
    
    const dietary = Array.from(document.querySelectorAll('input[name="dietary"]:checked'))
        .map(cb => cb.value);
    
    const tags = document.getElementById('recipeTags').value
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag);
    
    return {
        name: document.getElementById('recipeName').value,
        description: document.getElementById('recipeDescription').value,
        prepTime: parseInt(document.getElementById('prepTime').value),
        cookTime: parseInt(document.getElementById('cookTime').value),
        servings: parseInt(document.getElementById('servings').value),
        difficulty: document.getElementById('difficulty').value,
        cuisine: document.getElementById('cuisine').value,
        ingredients: getIngredientsData(),
        instructions: getInstructionsData(),
        mealTypes: mealTypes,
        dietary: dietary,
        tags: tags,
        nutrition: {
            calories: parseInt(document.getElementById('calories').value) || 0,
            protein: parseFloat(document.getElementById('protein').value) || 0,
            carbs: parseFloat(document.getElementById('carbs').value) || 0,
            fat: parseFloat(document.getElementById('fat').value) || 0
        }
    };
}

function submitRecipe() {
    const formData = getFormData();
    
    // Create recipe object
    const newRecipe = {
        id: 'user-' + Date.now(),
        ...formData,
        image: {
            small: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
            large: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
            alt: formData.name
        },
        author: authManager.currentUser ? authManager.currentUser.name : 'Anonymous',
        dateAdded: new Date().toISOString().split('T')[0],
        rating: 0,
        reviewCount: 0,
        userSubmitted: true
    };
    
    // Save to localStorage
    saveUserRecipe(newRecipe);
    
    showNotification('Recipe submitted successfully!', 'success');
    
    // Reset form
    document.getElementById('recipeForm').reset();
    
    // Clear dynamic fields
    document.getElementById('ingredientsContainer').innerHTML = `
        <div class="ingredient-item">
            <input type="text" class="ingredient-amount" placeholder="Amount" required>
            <input type="text" class="ingredient-unit" placeholder="Unit" required>
            <input type="text" class="ingredient-name" placeholder="Ingredient name" required>
            <input type="text" class="ingredient-notes" placeholder="Notes (optional)">
            <button type="button" class="btn-remove-ingredient">Remove</button>
        </div>
    `;
    
    document.getElementById('instructionsContainer').innerHTML = `
        <div class="instruction-item">
            <textarea class="instruction-text" placeholder="Describe this step..." required></textarea>
            <input type="number" class="instruction-duration" placeholder="Duration (minutes, optional)">
            <button type="button" class="btn-remove-instruction">Remove</button>
        </div>
    `;
    
    // Reinitialize remove buttons
    setupRemoveButtons(document.getElementById('ingredientsContainer'), '.btn-remove-ingredient');
    setupRemoveButtons(document.getElementById('instructionsContainer'), '.btn-remove-instruction');
}

function saveUserRecipe(recipe) {
    const userRecipes = JSON.parse(localStorage.getItem('user-recipes') || '[]');
    userRecipes.push(recipe);
    localStorage.setItem('user-recipes', JSON.stringify(userRecipes));
}