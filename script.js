const recipeForm = document.getElementById('recipe-form');
const recipeName = document.getElementById('recipe-name');
const recipeDescription = document.getElementById('recipe-description');
const recipeList = document.getElementById('recipe-list');

const recipes = [
    {
        name: 'Golden Pancakes',
        description: 'Fluffy pancakes with a touch of vanilla and cinnamon. Great for a bright weekend breakfast.',
        favorite: false
    },
    {
        name: 'Avocado Toast',
        description: 'Creamy avocado spread on toasted sourdough, finished with chili flakes and lemon zest.',
        favorite: false
    },
    {
        name: 'Mango Salsa',
        description: 'Fresh mango, red onion, cilantro, and lime juice make a vibrant topping or snack.',
        favorite: false
    }
];

function createRecipeCard(recipe, index) {
    const listItem = document.createElement('li');
    listItem.className = 'recipe-card';

    const header = document.createElement('header');

    const titleWrap = document.createElement('div');
    titleWrap.className = 'title-wrap';

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.className = 'favorite-btn' + (recipe.favorite ? ' is-favorite' : '');
    favoriteButton.textContent = recipe.favorite ? '★' : '☆';
    favoriteButton.setAttribute('aria-label', `${recipe.favorite ? 'Unmark' : 'Mark'} ${recipe.name} as favorite`);
    favoriteButton.setAttribute('aria-pressed', recipe.favorite ? 'true' : 'false');
    favoriteButton.addEventListener('click', () => {
        recipes[index].favorite = !recipes[index].favorite;
        render();
    });

    const title = document.createElement('h3');
    title.textContent = recipe.name;

    titleWrap.appendChild(favoriteButton);
    titleWrap.appendChild(title);

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = '✕';
    deleteButton.setAttribute('aria-label', `Delete ${recipe.name}`);
    deleteButton.addEventListener('click', () => {
        recipes.splice(index, 1);
        render();
    });

    header.appendChild(titleWrap);
    header.appendChild(deleteButton);

    const description = document.createElement('p');
    description.textContent = recipe.description;

    listItem.appendChild(header);
    listItem.appendChild(description);

    return listItem;
}

function render() {
    recipeList.innerHTML = '';
    const ordered = recipes
        .map((recipe, index) => ({ recipe, index }))
        .sort((a, b) => Number(b.recipe.favorite) - Number(a.recipe.favorite));

    ordered.forEach(({ recipe, index }) => {
        recipeList.appendChild(createRecipeCard(recipe, index));
    });
}

recipeForm.addEventListener('submit', event => {
    event.preventDefault();

    const nameValue = recipeName.value.trim();
    const descValue = recipeDescription.value.trim();

    if (!nameValue || !descValue) {
        return;
    }

    recipes.unshift({
        name: nameValue,
        description: descValue,
        favorite: false
    });

    render();

    recipeForm.reset();
    recipeName.focus();
});

render();
