/**
 * Product Data for DM RESTAURANT
 * Simulates a database of menu items.
 */

const menuData = [
    {
        id: 1,
        name: "Truffle Risotto",
        category: "mains",
        price: 9600.00,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=2070&auto=format&fit=crop",
        description: "Creamy arborio rice cooked with wild mushrooms, finished with parmesan and shaved black truffle.",
        ingredients: ["Arborio Rice", "Wild Mushrooms", "Black Truffle", "Parmesan", "Butter", "White Wine"],
        calories: 650
    },
    {
        id: 2,
        name: "Wagyu Beef Steak",
        category: "mains",
        price: 25500.00,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2070&auto=format&fit=crop",
        description: "A5 grade Wagyu beef served with garlic potato purée, seasonal asparagus, and red wine reduction.",
        ingredients: ["A5 Wagyu Beef", "Potatoes", "Garlic", "Asparagus", "Red Wine", "Thyme"],
        calories: 820
    },
    {
        id: 3,
        name: "Lobster Bisque",
        category: "starters",
        price: 5400.00,
        image: "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=800",
        description: "Rich and creamy lobster soup garnished with fresh herbs and a drizzle of truffle oil.",
        ingredients: ["Fresh Lobster", "Heavy Cream", "Sherry", "Truffle Oil", "Chives"],
        calories: 340
    },
    {
        id: 4,
        name: "Caprese Salad",
        category: "starters",
        price: 4200.00,
        image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1969&auto=format&fit=crop",
        description: "Fresh mozzarella, vine-ripened tomatoes, and sweet basil, drizzled with balsamic glaze.",
        ingredients: ["Mozzarella", "Tomatoes", "Basil", "Balsamic Glaze", "Olive Oil"],
        calories: 220
    },
    {
        id: 5,
        name: "Chocolate Fondant",
        category: "desserts",
        price: 3600.00,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070&auto=format&fit=crop",
        description: "Warm chocolate cake with a gooey molten center, served with vanilla bean ice cream.",
        ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour", "Vanilla Ice Cream"],
        calories: 550
    },
    {
        id: 6,
        name: "Lemon Tart",
        category: "desserts",
        price: 3000.00,
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=1974&auto=format&fit=crop",
        description: "Tangy lemon curd in a buttery shortbread crust, topped with toasted meringue.",
        ingredients: ["Lemons", "Eggs", "Butter", "Sugar", "Shortbread Crust"],
        calories: 380
    },
    {
        id: 7,
        name: "Signature Cocktails",
        category: "drinks",
        price: 4500.00,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
        description: "A selection of handcrafted cocktails crafted by our expert mixologists.",
        ingredients: ["Premium Spirits", "Fresh Juices", "House-made Syrups"],
        calories: 180
    },
    {
        id: 8,
        name: "Artisan Spring Rolls",
        category: "starters",
        price: 3600.00,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
        description: "Crispy vegetable spring rolls served with a sweet chili plum dipping sauce.",
        ingredients: ["Rice Paper", "Cabbage", "Carrots", "Glass Noodles", "Plum Sauce"],
        calories: 280
    }
];

// If we are in browser environment, expose this to window
if (typeof window !== 'undefined') {
    window.menuData = menuData;
}
