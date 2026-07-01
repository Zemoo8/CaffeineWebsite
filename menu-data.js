/* ===========================================================
   CAFFEINE — MENU DATA
   -----------------------------------------------------------
   This is the ONLY file you usually need to touch to update
   prices, add/remove items, or edit descriptions.

   HOW TO EDIT PRICES (easy mode):
   Open "price-editor.html" in any web browser (double-click it),
   change the numbers, and click "Télécharger le fichier mis à
   jour" — then replace this file with the one you downloaded.

   HOW TO EDIT BY HAND (for developers):
   Every item looks like:
     { name: "Cappuccino", price: 5 }
   or with a description:
     { name: "Cappuccino", desc: "Some detail", price: 5 }
   Just change the number after "price:" — keep the quotes around
   text, and keep the commas between items.

   HOW TO ADD PHOTOS:
   See "price-editor.html" -> the "Photos" tab, or PHOTOS.md.
   Each item automatically looks for an image file named exactly
   like the one shown there, inside the images/ folder. If the
   file isn't there yet, a placeholder is shown automatically —
   nothing else to configure.
   =========================================================== */

window.CAFFEINE_MENU = [
      { id: "formules", fr: "Formules Petit-Déj", en: "Breakfast Sets", items: [
        { name: "Classique", desc: "Café au choix, viennoiserie, jus frais, eau 0,5L", price: 8 },
        { name: "Saveur", desc: "Café, jus, viennoiserie, mini pancake pistache, beurre, Nutella, spéculoos, omelette, charcuterie, salade de fruits, eau 0,5L", price: 20 },
        { name: "Caffeine", desc: "2 cafés, 2 jus, 2 viennoiseries, mini pancakes, toast healthy, mini sandwich, croque-monsieur, beurre, confiture, Nutella, omelette, charcuterie, salade de fruits, eau 1L", price: 39 },
        { name: "Healthy", desc: "Café, jus, granola bowl, toast gourmand healthy, omelette, charcuterie, eau 0,5L", price: 26 },
        { name: "Caffeine Le Brunch", desc: "2 cafés, 2 jus, 2 viennoiseries, 2 granola bowls, plat sucré, plat charcuterie, 2 plats salés, plat tunisien, eau 1L", price: 58 },
      ]},
      { id: "healthy", fr: "Healthy & Extras", en: "Healthy & Extras", items: [
        { name: "Granola Bowl", price: 13.5 },
        { name: "Omelette Simple", price: 5 },
        { name: "Omelette au Thon", price: 7 },
        { name: "Toast Gourmand au choix", price: 12 },
        { name: "Salade César", price: 16 },
        { name: "Salade de Fruits", price: 6 },
        { name: "Croissant", price: 2.5 },
        { name: "Cake", price: 2.5 },
        { name: "Croissant Salé", price: 9 },
        { name: "Croissant Sucré Gourmand", price: 11 },
        { name: "Croque-Monsieur", price: 7 },
        { name: "Plat de Charcuterie", price: 10 },
        { name: "Gaufre Salée", price: 12 },
        { name: "Plat Tunisien", price: 9 },
      ]},
      { id: "crepes-sucrees", fr: "Crêpes Sucrées", en: "Sweet Crêpes", items: [
        { name: "Nutella", price: 11 },
        { name: "Nutella & Banane", price: 13 },
        { name: "Speculoos", price: 13 },
        { name: "Ferrero", price: 13 },
        { name: "Kinder", price: 13 },
        { name: "Oreo", price: 13 },
        { name: "Pistache", price: 16 },
        { name: "Choco Max", price: 17 },
        { name: "La Diva", price: 13 },
        { name: "Brownies", price: 12 },
        { name: "Sushi Brownies", price: 13 },
        { name: "Sushi Banane", price: 14 },
      ]},
      { id: "crepes-salees", fr: "Crêpes Salées", en: "Savory Crêpes", items: [
        { name: "Jambon & Fromage", price: 9 },
        { name: "Thon & Fromage", price: 10 },
        { name: "4 Fromages", price: 12 },
        { name: "Poulet Grillé", price: 12.5 },
        { name: "Poulet Pané", price: 13.5 },
        { name: "Cordon Bleu", price: 14 },
        { name: "Pesto", price: 15 },
        { name: "Alfredo", price: 15 },
        { name: "Viande Hachée", price: 13 },
      ]},
      { id: "panini", fr: "Panini", en: "Panini", items: [
        { name: "Jambon & Fromage", price: 8 },
        { name: "Thon & Fromage", price: 9 },
        { name: "4 Fromages", price: 10 },
        { name: "Poulet Grillé", price: 10.5 },
        { name: "Poulet Pané", price: 11 },
        { name: "Cordon Bleu", price: 11.5 },
      ]},
      { id: "tacos", fr: "Tacos", en: "Tacos", items: [
        { name: "Poulet Grillé", price: 13 },
        { name: "Poulet Pané", price: 13.5 },
        { name: "Cordon Bleu", price: 14 },
        { name: "Viande Hachée", price: 15 },
      ]},
      { id: "burger", fr: "Burger", en: "Burger", items: [
        { name: "Boeuf", price: 14 },
        { name: "Chicken", price: 13 },
        { name: "Double", price: 18 },
      ]},
      { id: "fries", fr: "Fries Bowl", en: "Fries Bowl", items: [
        { name: "Crispy", price: 15.5 },
        { name: "Cheesy", price: 17 },
        { name: "Steak", price: 18 },
      ]},
      { id: "gaufres", fr: "Gaufres", en: "Waffles", items: [
        { name: "Nutella", price: 12 },
        { name: "Nutella & Banane", price: 14 },
        { name: "Speculoos", price: 15 },
        { name: "Ferrero", price: 15 },
        { name: "Kinder", price: 15 },
        { name: "Oreo", price: 15 },
        { name: "Pistache", price: 17 },
        { name: "Choco Max", price: 17.5 },
        { name: "Caffeine", price: 18 },
      ]},
      { id: "bubble", fr: "Bubble Waffle", en: "Bubble Waffle", items: [
        { name: "Nutella", price: 13 },
        { name: "Nutella & Banane", price: 15 },
        { name: "Speculoos", price: 16 },
        { name: "Ferrero", price: 16 },
        { name: "Kinder", price: 16 },
        { name: "Oreo", price: 16 },
        { name: "Pistache", price: 18 },
        { name: "Choco Max", price: 18.5 },
        { name: "Caffeine", price: 18 },
      ]},
      { id: "pancakes", fr: "Mini Pancakes", en: "Mini Pancakes", items: [
        { name: "Nutella", price: 12 },
        { name: "Nutella & Banane", price: 14 },
        { name: "Speculoos", price: 15 },
        { name: "Ferrero", price: 15 },
        { name: "Kinder", price: 15 },
        { name: "Oreo", price: 15 },
        { name: "Pistache", price: 17 },
        { name: "Choco Max", price: 17.5 },
        { name: "Caffeine", price: 18 },
      ]},
      { id: "desserts", fr: "Desserts & Glaces", en: "Desserts & Ice Cream", items: [
        { name: "Cheesecake", price: 11 },
        { name: "Nutella / Spéculoos / Oreo", price: 12 },
        { name: "Tiramisu", price: 8 },
        { name: "Fondant", price: 6 },
        { name: "Brownies", price: 6 },
        { name: "1 Boule", price: 5 },
        { name: "2 Boules", price: 9 },
        { name: "4 Boules", price: 16 },
        { name: "Banana Split", price: 18 },
      ]},
      { id: "speciaux", fr: "Nos Spéciaux", en: "House Specials", items: [
        { name: "Tacos Sucré Overdose", desc: "Nutella, Snickers, chocolat blanc, M&Ms, Milka, pistache", price: 17 },
        { name: "Pancake Anniversaire", desc: "Pour les grandes occasions", price: 25 },
      ]},
      { id: "cafes-chauds", fr: "Cafés Chauds", en: "Hot Coffee", items: [
        { name: "Express", price: 3.5 },
        { name: "Americain", price: 3.5 },
        { name: "Cappucin", price: 4 },
        { name: "Cappuccino", price: 5 },
        { name: "Café Crème", price: 4.5 },
        { name: "Café Turc", price: 5 },
        { name: "Nescafé", price: 5 },
        { name: "Café Noisette / Caramel", price: 5 },
        { name: "Affogato au choix", price: 8 },
        { name: "Chocolat Chaud", price: 7 },
        { name: "Chocolat Glacé", price: 9 },
        { name: "Chocolat Liégeois", price: 10 },
        { name: "Chocolat Viennois", price: 10 },
        { name: "Café Pistachio", price: 10 },
      ]},
      { id: "frappuccinos", fr: "Frappuccinos", en: "Frappuccinos", items: [
        { name: "Vanille / Noisette / Caramel", price: 12 },
        { name: "Nutella / Spéculoos / Mocha", price: 13 },
        { name: "Matcha / Pistache", price: 14 },
      ]},
      { id: "milkshakes", fr: "Milkshakes", en: "Milkshakes", items: [
        { name: "Vanille / Fraise / Pistache", price: 12 },
        { name: "Nutella", price: 13 },
        { name: "Brownies", price: 13 },
        { name: "Oreo", price: 14 },
        { name: "Kinder", price: 14 },
        { name: "Snickers", price: 14 },
        { name: "Ferrero", price: 14 },
        { name: "Speculoos", price: 14 },
      ]},
      { id: "cafes-glaces", fr: "Cafés Glacés", en: "Iced Coffee", items: [
        { name: "Latte", price: 7 },
        { name: "Vanille", price: 9 },
        { name: "Noisette", price: 9 },
        { name: "Caramel", price: 9 },
        { name: "Nutella", price: 10 },
        { name: "Speculoos", price: 11 },
        { name: "Pistache", price: 12 },
      ]},
      { id: "jus", fr: "Jus Frais", en: "Fresh Juice", items: [
        { name: "Orange", price: 5 },
        { name: "Citronnade", price: 6 },
        { name: "Citronnade aux Amandes", price: 8.5 },
        { name: "Fraise", price: 8 },
        { name: "Banane", price: 10 },
        { name: "Banane & Datte", price: 12 },
        { name: "Kiwi", price: 12 },
        { name: "Ananas", price: 12 },
        { name: "Pêche", price: 10 },
        { name: "Figue", price: 12 },
      ]},
      { id: "cocktails", fr: "Cocktails & Mojito", en: "Cocktails & Mojito", items: [
        { name: "Fresh", desc: "Fraise, citron", price: 9 },
        { name: "Exotique", desc: "Mangue, fruit de la passion, ananas", price: 12 },
        { name: "Sunberry", desc: "Kiwi, framboise, ananas", price: 14 },
        { name: "Turbo", desc: "Banane, dattes, miel, fruits secs", price: 15 },
        { name: "Tropical Punch", desc: "Orange, mangue", price: 12 },
        { name: "Piña Colada", desc: "Ananas, noix de coco", price: 12 },
        { name: "Jweim", desc: "Yaourt, fruits de saison, fruits secs, Nutella, biscuit", price: 13 },
        { name: "Cocktail Caffeine", desc: "4 fruits de saison, glace, fruits secs", price: 16 },
        { name: "Mojito Virgin", price: 7.5 },
        { name: "Mojito Blue / Fraise / Framboise / Fruits Rouges / Ananas / Mangue", price: 10 },
        { name: "Mojito Energy", price: 15 },
      ]},
      { id: "smoothies-the", fr: "Smoothies & Thé", en: "Smoothies & Tea", items: [
        { name: "Smoothie Banane", price: 13 },
        { name: "Smoothie Fraise", price: 11 },
        { name: "Smoothie Framboise", price: 13 },
        { name: "Smoothie Kiwi", price: 13 },
        { name: "Smoothie Ananas", price: 14 },
        { name: "Thé à la Marocaine", price: 4.5 },
        { name: "Thé aux Amandes", price: 6.5 },
        { name: "Thé aux Pignons", price: 8.5 },
        { name: "Le Mix (Fruits Secs)", price: 10 },
        { name: "Thé Matcha", price: 8 },
      ]},
      { id: "extras-boissons", fr: "Suppléments & Boissons", en: "Extras & Drinks", items: [
        { name: "Eau Minérale 0,5L", price: 2 },
        { name: "Eau Minérale 1L", price: 3.5 },
        { name: "Eau Gazéifiée", price: 4 },
        { name: "Soda", price: 4.5 },
        { name: "Boisson Énergétique", price: 9 },
        { name: "Supplément Chantilly", price: 2.5 },
        { name: "Supplément Topping", desc: "Nutella, spéculoos, pistache", price: 4 },
        { name: "Supplément Fruits Secs", price: 3.5 },
      ]},
      { id: "jeux-evenements", fr: "Jeux & Événements", en: "Games & Events", items: [
        { name: "Coin Jeux", desc: "Par table", price: 3 },
        { name: "Réservation Anniversaire", desc: "À partir de", price: 20 },
      ]},
    ];

window.CAFFEINE_REVIEWS = [
      { name: "Jeremy Bellefois", initials: "JB", stars: "★★★★★", text: "A beautiful place for a date. The place looks clean — a great quick morning coffee." },
      { name: "Aymen Maatki", initials: "AM", stars: "★★★★★", text: "Amazing nice place. I really recommend it." },
      { name: "donia miled", initials: "DM", stars: "★★★★★", text: "A café where you can literally breathe! Smoke-free, clean, quiet, friendly service." },
      { name: "Bouthaina Hannachi", initials: "BH", stars: "★★★★★", text: "Innovative concept with a play area. Friendly, youthful, and clean." },
      { name: "Ahlem Menzli", initials: "AZ", stars: "★★★★★", text: "Best coffee shop in Bizerte ❤️" },
      { name: "Mahmoud Letaief", initials: "ML", stars: "★★★★★", text: "A friendly place with a great atmosphere and a wide selection of food and drinks." },
    ];
