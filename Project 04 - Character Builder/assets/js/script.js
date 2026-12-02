const categories = {
    weapons: {
        images: [
            "/assets/img/Project 04 - Weapons Arrow.png",
            "/assets/img/Project 04 - Weapons Axe.png",
            "/assets/img/Project 04 - Weapons Magic.png",
            "/assets/img/Project 04 - Weapons Sword.png"
        ],
        index: 0,
        element: document.getElementById("weapons"),
        nextBtn: "0nextBtn",
        prevBtn: "0prevBtn",
    },
    armor: {
        images: [
            "/assets/img/Project 04 - Armor Metal.PNG",
            "/assets/img/Project 04 - Armor Nature.png",
            "/assets/img/Project 04 - Armor Simple.PNG"
        ],
        index: 0,
        element: document.getElementById("armor"),
        nextBtn: "1nextBtn",
        prevBtn: "1prevBtn",
    },
    species: {
        images: [
            "/assets/img/Project 04 - Character Drow.png",
            "/assets/img/Project 04 - Character Elf .png",
            "/assets/img/Project 04 - Character Human .png",
            "/assets/img/Project 04 - Character Orc.png"
        ],
        index: 0,
        element: document.getElementById("species"),
        nextBtn: "2nextBtn",
        prevBtn: "2prevBtn",
    },
};

function updateImage(cat) {
    const category = categories[cat];
    category.element.src = category.images[category.index];
}

function setupButtons() {
    for (const cat in categories) {
        const category = categories[cat];
        document.getElementById(category.nextBtn).addEventListener("click", () => {
            category.index = (category.index + 1) % category.images.length;
            updateImage(cat);
        });
        document.getElementById(category.prevBtn).addEventListener("click", () => {
            category.index =
                (category.index - 1 + category.images.length) % category.images.length;
            updateImage(cat);
        });
    }
}

function randomize() {
    for (const cat in categories) {
        const category = categories[cat];
        category.index = Math.floor(Math.random() * category.images.length);
        updateImage(cat);
    }
}
document.getElementById("random-btn").addEventListener("click", randomize);

for (const cat in categories) {
    updateImage(cat);
}

setupButtons();