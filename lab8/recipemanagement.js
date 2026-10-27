
const form = document.getElementById("recipe-form");

const nameInput = document.getElementById("recipe-name");
const categoryInput = document.getElementById("recipeCategory");
const timeInput = document.getElementById("recipeTime");
const detailsInput = document.getElementById("recipeDetails");

const imageInput = document.getElementById("recipe-image");
const imagePreview = document.getElementById("Image-preview");

const recipeList = document.getElementById("Recipe");
const searchInput = document.getElementById("search-input");

const dialog = document.getElementById("recipe-dialog");
const dialogContent = document.getElementById("recipe-details");
const closeDialogBtn = document.getElementById("close-dialog-btn");

const cancelButton = document.querySelector(".Cancel-button");
const submitButton = document.querySelector(".submit-button");


let recipes = [];

let nextId = 1;
let editingRecipeId = null;
let selectedImage = "";


imageInput.addEventListener("change", function () {
    const file = imageInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        imageInput.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        selectedImage = reader.result;

        imagePreview.src = selectedImage;
        imagePreview.hidden = false;
    };

    reader.readAsDataURL(file);
});

function createRecipeCard(recipe) {
    const card = document.createElement("article");
    card.classList.add("recipe-card");
    card.style.maxWidth = "360px";
    card.style.margin="12px";

    const image = document.createElement("img");
    image.alt = recipe.name;
    image.style.width = "100%";
    image.style.height = "180px";
    
    image.style.objectFit = "cover";

    if (recipe.image) {
        image.src = recipe.image;
    } else {
        image.hidden = true;
    }

    const content = document.createElement("div");
    content.classList.add("recipe-card-content");

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + recipe.category;

    const time = document.createElement("p");
    time.textContent = "Cooking time: " + recipe.time;

    const details = document.createElement("p");
    details.textContent = recipe.details.length > 120
        ? recipe.details.slice(0, 120) + "…"
        : recipe.details;

    const viewButton = document.createElement("button");
    viewButton.textContent = "View";
    viewButton.dataset.action = "view";
    viewButton.dataset.id = recipe.id;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = recipe.id;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = recipe.id;

    content.append(
        title,
        category,
        time,
        details,
        viewButton,
        editButton,
        deleteButton
    );

    card.append(image, content);

    return card;
}


function renderRecipes(list = recipes) {
    recipeList.replaceChildren();

    if (list.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No recipes found. Add your first recipe!";
        recipeList.append(message);
        return;
    }

    list.forEach(function (recipe) {
        const card = createRecipeCard(recipe);
        recipeList.append(card);
    });
}

function viewRecipe(recipe) {
    dialogContent.replaceChildren();

    if (recipe.image) {
        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = recipe.name;
        image.style.width = "100%";
        image.style.maxHeight = "400px";
        image.style.objectFit = "contain";
        dialogContent.append(image);
    }

    const title = document.createElement("h2");
    title.textContent = recipe.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + recipe.category;

    const time = document.createElement("p");
    time.textContent = "Cooking time: " + recipe.time;

    const details = document.createElement("p");
    details.textContent = recipe.details;

    dialogContent.append(title, category, time, details);
    dialog.showModal();
}

function editRecipe(recipe) {
    editingRecipeId = recipe.id;
    nameInput.value = recipe.name;
    categoryInput.value = recipe.category;
    timeInput.value = recipe.time;
    detailsInput.value = recipe.details;
    selectedImage = recipe.image || "";

    if (selectedImage) {
        imagePreview.src = selectedImage;
        imagePreview.hidden = false;
    } else {
        imagePreview.removeAttribute("src");
        imagePreview.hidden = true;
    }

    submitButton.textContent = "Update Recipe";
    form.scrollIntoView({ behavior: "smooth" });
}

function deleteRecipe(id) {
    recipes = recipes.filter(function (recipe) {
        return recipe.id !== id;
    });
    renderRecipes();
}

closeDialogBtn.addEventListener("click", function () {
    dialog.close();
});

// The HTML button is type="button", so submit the form explicitly.
submitButton.addEventListener("click", function () {
    form.requestSubmit();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const category = categoryInput.value;
    const time = timeInput.value.trim();
    const details = detailsInput.value.trim();

    if (!name || !time || !details) {
        alert("Please fill in all required fields.");
        return;
    }

    if (editingRecipeId === null) {
        // CREATE
        const newRecipe = {
            id: nextId++,
            name: name,
            category: category,
            time: time,
            details: details,
            image: selectedImage
        };

        recipes.push(newRecipe);
    } else {
        // UPDATE
        const recipe = recipes.find(function (r) {
            return r.id === editingRecipeId;
        });

        if (recipe) {
            recipe.name = name;
            recipe.category = category;
            recipe.time = time;
            recipe.details = details;
            recipe.image = selectedImage || recipe.image;
        }
    }

    renderRecipes();
    resetForm();
});

recipeList.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !recipeList.contains(button)) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const recipe = recipes.find(function (r) {
        return r.id === id;
    });

    if (!recipe) return;

    if (action === "view") {
        viewRecipe(recipe);
    }

    if (action === "edit") {
        editRecipe(recipe);
    }

    if (action === "delete") {
        deleteRecipe(id);
    }
});

function resetForm() {
    form.reset();

    editingRecipeId = null;
    selectedImage = "";

    imagePreview.removeAttribute("src");
    imagePreview.hidden = true;

    submitButton.textContent = "Add Recipe";
}

cancelButton.addEventListener("click", function (event) {
    // The cancel button has no type attribute and would otherwise submit the form.
    event.preventDefault();
    resetForm();
});

searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase().trim();

    const filteredRecipes = recipes.filter(function (recipe) {
        return (
            recipe.name.toLowerCase().includes(query) ||
            recipe.category.toLowerCase().includes(query) ||
            recipe.details.toLowerCase().includes(query)
        );
    });

    renderRecipes(filteredRecipes);
});

renderRecipes();
 
