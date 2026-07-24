var allMeals = [
    {
        img: "images/imgi_2_photo-1568901346375-23c9450c58cd.jpg",
        rate: 4.6,
        reviews: 421,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        difficulty: "Easy",
        country: "American",
        name: "Classic Beef Burger",
        comment: "Juicy homemade burger with all the fixings",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments",
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
        ],
        nutrition: {
            calories: 650,
            protein: 38,
            carbohydrates: 42,
            fat: 35,
            fiber: 2,
            sodium: 920,
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor",
        ],
    },
    {
        img: "images/imgi_2_photo-1529692236671-f1f6cf9683ba.jpg",
        rate: 4.7,
        reviews: 412,
        prepTime: 15,
        cookTime: 240,
        servings: 4,
        difficulty: "Easy",
        country: "American",
        name: "BBQ Pulled Pork",
        comment: "Slow-cooked tender pork in smoky barbecue sauce",
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving",
        ],
        instructions: [
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top.",
        ],
        nutrition: {
            calories: 620,
            protein: 48,
            carbohydrates: 52,
            fat: 22,
            fiber: 3,
            sodium: 1180,
        },
        tips: [
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months",
        ],
    },
    {
        img: "images/imgi_2_photo-1574071318508-1cdbab80d002.jpg",
        rate: 4.9,
        reviews: 512,
        prepTime: 90,
        cookTime: 12,
        servings: 2,
        difficulty: "Intermediate",
        country: "Italian",
        name: "Margherita Pizza",
        comment: "Classic Italian pizza with fresh mozzarella and basil",
        ingredients: [
            "300g pizza dough",
            "200g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Parmesan cheese for topping",
        ],
        instructions: [
            "Let pizza dough come to room temperature and rest for 1 hour.",
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
        ],
        nutrition: {
            calories: 580,
            protein: 24,
            carbohydrates: 68,
            fat: 22,
            fiber: 4,
            sodium: 920,
        },
        tips: [
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture",
        ],
    },
    {
        img: "images/imgi_2_photo-1546793665-c74683f339c1.jpg",
        rate: 4.4,
        reviews: 198,
        prepTime: 15,
        cookTime: 0,
        servings: 2,
        difficulty: "Easy",
        country: "Mediterranean",
        name: "Caesar Salad",
        comment: "Classic salad with crispy romaine and creamy dressing",
        ingredients: [
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper",
        ],
        instructions: [
            "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
            "Place lettuce in a large salad bowl.",
            "Add Caesar dressing and toss until evenly coated.",
            "Add croutons and half the parmesan cheese. Toss gently.",
            "Top with remaining parmesan shavings and anchovies if using.",
            "Serve immediately with lemon wedges and fresh black pepper.",
        ],
        nutrition: {
            calories: 320,
            protein: 12,
            carbohydrates: 18,
            fat: 22,
            fiber: 3,
            sodium: 680,
        },
        tips: [
            "Use cold, crisp lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve",
        ],
    },
    {
        img: "images/imgi_2_photo-1601050690597-df0568f70950.jpg",
        rate: 4.8,
        reviews: 234,
        prepTime: 30,
        cookTime: 60,
        servings: 4,
        difficulty: "Intermediate",
        country: "Mediterranean",
        name: "Greek Moussaka",
        comment: "Traditional layered eggplant casserole with lamb",
        ingredients: [
            "3 large eggplants, sliced",
            "500g ground lamb",
            "400g canned tomatoes",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "500ml béchamel sauce",
            "100g parmesan cheese",
            "Cinnamon and oregano",
            "Olive oil",
        ],
        instructions: [
            "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
            "Brush eggplant slices with olive oil, grill or bake until softened.",
            "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
            "Preheat oven to 180°C (350°F).",
            "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
            "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
        ],
        nutrition: {
            calories: 580,
            protein: 36,
            carbohydrates: 32,
            fat: 32,
            fiber: 8,
            sodium: 820,
        },
        tips: [
            "Salt eggplant to remove bitterness",
            "Don't skip the resting time - it helps set the layers",
            "Use ground beef if lamb is unavailable",
            "Make ahead and reheat for easier serving",
        ],
    },
    {
        img: "images/imgi_2_photo-1565299585323-38d6b0865b47.jpg",
        rate: 4.6,
        reviews: 278,
        prepTime: 15,
        cookTime: 20,
        servings: 4,
        difficulty: "Easy",
        country: "American",
        name: "Beef Tacos",
        comment: "Flavorful Mexican tacos with seasoned ground beef",
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
        ],
        nutrition: {
            calories: 420,
            protein: 26,
            carbohydrates: 32,
            fat: 20,
            fiber: 4,
            sodium: 780
        },
        tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ]
    },
    {
        img: "images/imgi_2_photo-1509722747041-616f39b57569.jpg",
        rate: 4.5,
        reviews: 189,
        prepTime: 10,
        cookTime: 5,
        servings: 2,
        difficulty: "Easy",
        country: "Italian",
        name: "Caprese Sandwich",
        comment: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze",
            "Olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Slice ciabatta bread in half horizontally.",
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.",
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
            "Close sandwich, cut in half, and serve immediately."
        ],
        nutrition: {
            calories: 480,
            protein: 22,
            carbohydrates: 48,
            fat: 22,
            fiber: 3,
            sodium: 680
        },
        tips: [
            "Use ripe, in-season tomatoes for best flavor",
            "Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy",
            "Add prosciutto or salami for a heartier sandwich"
        ]
    },
    {
        img: "images/imgi_2_photo-1633504581786-316c8002b1b9.jpg",
        rate: 4.8,
        reviews: 356,
        prepTime: 10,
        cookTime: 15,
        servings: 2,
        difficulty: "Easy",
        country: "Seafood",
        name: "Shrimp Scampi",
        comment: "Garlicky shrimp in white wine butter sauce",
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes"
        ],
        instructions: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with parsley, lemon zest, and serve immediately."
        ],
        nutrition: {
            calories: 520,
            protein: 36,
            carbohydrates: 54,
            fat: 18,
            fiber: 3,
            sodium: 620
        },
        tips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste"
        ]
    },
    {
        img: "images/imgi_2_photo-1603133872878-684f208fb84b.jpg",
        rate: 4.5,
        reviews: 324,
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        difficulty: "Easy",
        country: "Asian",
        name: "Chicken Stir-Fry",
        comment: "Quick and healthy stir-fry with colorful vegetables",
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated"
        ],
        instructions: [
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles."
        ],
        nutrition: {
            calories: 320,
            protein: 34,
            carbohydrates: 18,
            fat: 12,
            fiber: 5,
            sodium: 840
        },
        tips: [
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch"
        ]
    },
    {
        img: "images/imgi_2_photo-1546069901-ba9599a7e63c.jpg",
        rate: 4.5,
        reviews: 156,
        prepTime: 20,
        cookTime: 35,
        servings: 2,
        difficulty: "Easy",
        country: "Mediterranean",
        name: "Mediterranean Quinoa Bowl",
        comment: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        ingredients: [
            "1 cup quinoa",
            "Cherry tomatoes, halved",
            "Cucumber, diced",
            "Red onion, sliced",
            "Kalamata olives",
            "Feta cheese, crumbled",
            "Fresh parsley",
            "Tahini dressing"
        ],
        instructions: [
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
            "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
        ],
        nutrition: {
            calories: 480,
            protein: 18,
            carbohydrates: 58,
            fat: 20,
            fiber: 10,
            sodium: 540
        },
        tips: [
            "Rinse quinoa well to remove bitter coating",
            "Let quinoa cool before adding fresh ingredients",
            "Make extra tahini dressing - it keeps well in the fridge",
            "Add grilled chicken or chickpeas for extra protein"
        ]
    },
];
function display() {
    var randomIndex = Math.floor(Math.random() * allMeals.length);
    var randomMeals = allMeals[randomIndex];

    /*
    واجهتني مشكلة ان بعض الاريز في بعض الوجبات تكون اكثر او اقل من باقي الواجبات فبحثت و لقيت حلين يا اختار 
    (forEach) او (map)
    فاستخدمت الماب لانه افضل و انظف من الفور
    */

    var ingredientsHTML = "";
    var instructionsHTML = "";
    var tipsHTML = "";

    for (var i = 0; i < randomMeals.ingredients.length; i++) {
        ingredientsHTML += `
        <li class="d-flex align-items-center gap-3">
            <span class="num-circle">${i + 1}</span> ${randomMeals.ingredients[i]}
        </li>`;
    }
    for (var j = 0; j < randomMeals.instructions.length; j++) {
        instructionsHTML += `
        <li class="d-flex gap-3">
            <span class="num-circle flex-shrink-0">${j + 1}</span>
            <div>${randomMeals.instructions[j]}</div>
        </li>`;
    }
    for (var k = 0; k < randomMeals.tips.length; k++) {
        tipsHTML += `
        <li class="d-flex align-items-center gap-3">
            <span class="check-icon"><i class="fa-solid fa-circle-check"></i></span>
            ${randomMeals.tips[k]}
        </li>`
    }

    var cartoona = `<div class="row g-0">
    <div class="col-lg-5 recipe-image-col position-relative">
        <img src=${randomMeals.img} alt="${randomMeals.name}" class="w-100 h-100 object-fit-cover recipe-img">
        <div class="rating-badge d-flex align-items-center gap-2 position-absolute">
            <i class="fa-solid fa-star"></i>
            <span class="rating-num">${randomMeals.rate}</span>
            <span class="rating-reviews">(${randomMeals.reviews} reviews)</span>
        </div>
        <div class="recipe-meta-grid d-flex position-absolute start-0 end-0 bottom-0 bg-white">
            <div class="meta-item text-center align-items-center justify-content-center d-flex flex-column flex-fill">
                <i class="fa-solid fa-clock meta-icon meta-icon-orange"></i>
                <p class="meta-label">Prep Time</p>
                <p class="meta-value">${randomMeals.prepTime} min</p>
            </div>
            <div class="meta-item text-center align-items-center justify-content-center d-flex flex-column flex-fill">
                <i class="fa-solid fa-fire meta-icon meta-icon-red"></i>
                <p class="meta-label">Cook Time</p>
                <p class="meta-value">${randomMeals.cookTime} min</p>
            </div>
            <div class="meta-item text-center align-items-center justify-content-center d-flex flex-column flex-fill">
                <i class="fa-solid fa-users meta-icon meta-icon-blue"></i>
                <p class="meta-label">Servings</p>
                <p class="meta-value">${randomMeals.servings} people</p>
            </div>
        </div>
    </div>
    
    <div class="col-lg-7">
        <div class="recipe-content p-4 p-lg-5">
            <div class="d-flex gap-2 mb-3">
                <span class="badge-tag badge-easy">${randomMeals.difficulty}</span>
                <span class="badge-tag badge-american">${randomMeals.country}</span>
            </div>
            <div class="d-flex justify-content-between align-items-start gap-3">
                <h2 class="recipe-title m-0">${randomMeals.name}</h2>
                <div class="d-flex gap-2 flex-shrink-0">
                    <button class="icon-btn"><i class="fa-solid fa-bookmark"></i></button>
                    <button class="icon-btn"><i class="fa-solid fa-share-nodes"></i></button>
                </div>
            </div>
            <p class="recipe-subtitle mb-4">${randomMeals.comment}</p>

            <nav>
                <div class="nav nav-tabs" id="nav-tab" role="tablist">
                    <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#nav-Ingredients"><i class="fa-solid fa-list-check"></i> Ingredients</button>
                    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nav-Instructions"><i class="fa-solid fa-book-open"></i> Instructions</button>
                    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nav-Nutrition"><i class="fa-solid fa-chart-pie"></i> Nutrition</button>
                    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nav-Chef"><i class="fa-solid fa-lightbulb"></i> Chef's Tips</button>
                </div>
            </nav>

            <div class="tab-content" id="nav-tabContent">
                <div class="tab-pane fade show active" id="nav-Ingredients">
                    <ul class="ingredients-list list-unstyled m-0">${ingredientsHTML}</ul>
                </div>
                <div class="tab-pane fade" id="nav-Instructions">
                    <ul class="instructions-list scrollable-list list-unstyled m-0">${instructionsHTML}</ul>
                </div>
                <div class="tab-pane fade" id="nav-Nutrition">
                    <div class="row nutrition-grid-2col g-3 m-0">
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-calories"><i class="fa-solid fa-fire"></i></span>Calories</div><strong>${randomMeals.nutrition.calories} kcal</strong></div></div>
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-protein"><i class="fa-solid fa-dumbbell"></i></span>Protein</div><strong>${randomMeals.nutrition.protein}g</strong></div></div>
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-carbs"><i class="fa-solid fa-wheat-awn"></i></span>Carbohydrates</div><strong>${randomMeals.nutrition.carbohydrates}g</strong></div></div>
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-fat"><i class="fa-solid fa-droplet"></i></span>Fat</div><strong>${randomMeals.nutrition.fat}g</strong></div></div>
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-fiber"><i class="fa-solid fa-seedling"></i></span>Fiber</div><strong>${randomMeals.nutrition.fiber}g</strong></div></div>
                        <div class="col-md-6"><div class="nutrition-card d-flex justify-content-between align-items-center"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon bg-sodium"><i class="fa-solid fa-cube"></i></span>Sodium</div><strong>${randomMeals.nutrition.sodium}mg</strong></div></div>
                    </div>
                </div>
                <div class="tab-pane fade" id="nav-Chef">
                    <ul class="chef-tips-list list-unstyled m-0">${tipsHTML}</ul>
                </div>
            </div>

            <button onclick="display()" class="btn-try-another mt-4">
                <i class="fa-solid fa-arrows-rotate"></i> Try Another Recipe
            </button>
        </div>
    </div>
</div>`;
    document.getElementById("main-content").innerHTML = cartoona;
}
display()