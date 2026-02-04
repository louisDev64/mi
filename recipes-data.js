// Recipe Data - Based on africa-cuisine.com/fr/
const recipesData = [
    // Entrées
    {
        name: 'Zaalouk Marocain',
        category: 'Entrées',
        cuisine: 'Maroc',
        Image: 'image(1)',
        price: 8.99,
        description: 'Caviar d\'aubergines grillées',
        tags: ['Entrées', 'Maroc', 'Végétarien']
    },
    {
        name: 'Salade Méchouia',
        category: 'Entrées',
        cuisine: 'Tunisie',
        emoji: '',
        price: 7.99,
        description: 'Salade de poivrons et tomates grillées',
        tags: ['Entrées', 'Tunisie', 'Salade']
    },
    {
        name: 'Kachumbari',
        category: 'Entrées',
        cuisine: 'Kenya',
        emoji: '🥒',
        price: 6.99,
        description: 'Salade africaine rafraîchissante',
        tags: ['Entrées', 'Kenya', 'Est-Africain']
    },
    {
        name: 'Crevettes Pil Pil',
        category: 'Entrées',
        cuisine: 'Maroc',
        emoji: '🦐',
        price: 12.99,
        description: 'Crevettes épicées à l\'ail et huile d\'olive',
        tags: ['Entrées', 'Maroc', 'Fruits de Mer']
    },
    {
        name: 'Foutou Banane',
        category: 'Entrées',
        cuisine: 'Côte d\'Ivoire',
        emoji: '🍌',
        price: 9.99,
        description: 'Pâte de bananes plantains',
        tags: ['Entrées', 'Côte d\'Ivoire']
    },
    {
        name: 'Foufou de Manioc',
        category: 'Entrées',
        cuisine: 'Cameroun',
        emoji: '🥔',
        price: 7.99,
        description: 'Fufu traditionnel de manioc',
        tags: ['Entrées', 'Cameroun', 'Végétalien']
    },
    {
        name: 'Sauce Verte',
        category: 'Entrées',
        cuisine: 'Sénégal',
        emoji: '🌿',
        price: 6.99,
        description: 'Sauce accompagnement classique',
        tags: ['Entrées', 'Sénégal', 'Sauce']
    },
    {
        name: 'Alloco',
        category: 'Entrées',
        cuisine: 'Côte d\'Ivoire',
        emoji: '🍟',
        price: 5.99,
        description: 'Bananes plantains frites',
        tags: ['Entrées', 'Côte d\'Ivoire']
    },

    // Plats Principaux
    {
        name: 'Couscous Marocain',
        category: 'Plats',
        cuisine: 'Maroc',
        emoji: '🍲',
        price: 14.99,
        description: 'Couscous traditionnel au poulet',
        tags: ['Plats', 'Maroc', 'Couscous']
    },
    {
        name: 'Tajine au Poulet',
        category: 'Plats',
        cuisine: 'Tunisie',
        emoji: '🥘',
        price: 13.99,
        description: 'Tajine tunisien authentique',
        tags: ['Plats', 'Tunisie', 'Poulet']
    },
    {
        name: 'Thieboudienne',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🍚',
        price: 15.99,
        description: 'Riz traditionnel au poisson sénégalais',
        tags: ['Plats', 'Sénégal', 'Poisson']
    },
    {
        name: 'Mafé Poulet',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🥜',
        price: 14.99,
        description: 'Ragoût de poulet à la sauce arachide',
        tags: ['Plats', 'Sénégal', 'Poulet']
    },
    {
        name: 'Mafé Boeuf',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🍖',
        price: 16.99,
        description: 'Ragoût de boeuf à la sauce arachide',
        tags: ['Plats', 'Sénégal', 'Boeuf']
    },
    {
        name: 'Poulet Yassa',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🍗',
        price: 13.99,
        description: 'Poulet mariné aux oignons',
        tags: ['Plats', 'Sénégal', 'Poulet']
    },
    {
        name: 'Doro Wat',
        category: 'Plats',
        cuisine: 'Éthiopie',
        emoji: '🌶️',
        price: 12.99,
        description: 'Ragoût de poulet éthiopien épicé',
        tags: ['Plats', 'Éthiopie', 'Poulet']
    },
    {
        name: 'Jollof Rice',
        category: 'Plats',
        cuisine: 'Ghana',
        emoji: '🍛',
        price: 11.99,
        description: 'Riz jollof traditionnel ouest-africain',
        tags: ['Plats', 'Ghana', 'Riz']
    },
    {
        name: 'Sauce Arachide',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🥄',
        price: 13.99,
        description: 'Sauce arachide mythique africaine',
        tags: ['Plats', 'Sénégal', 'Sauce']
    },
    {
        name: 'Garba',
        category: 'Plats',
        cuisine: 'Côte d\'Ivoire',
        emoji: '🐟',
        price: 12.99,
        description: 'Attieke et thon frit',
        tags: ['Plats', 'Côte d\'Ivoire', 'Poisson']
    },
    {
        name: 'Sauce Gombo',
        category: 'Plats',
        cuisine: 'Sénégal',
        emoji: '🥬',
        price: 11.99,
        description: 'Soupe kandia traditionnelle',
        tags: ['Plats', 'Sénégal', 'Sauce']
    },
    {
        name: 'Sauce Graine',
        category: 'Plats',
        cuisine: 'Côte d\'Ivoire',
        emoji: '🌴',
        price: 12.99,
        description: 'Sauce huile de palme',
        tags: ['Plats', 'Côte d\'Ivoire', 'Sauce']
    },
    {
        name: 'Bobotie',
        category: 'Plats',
        cuisine: 'Afrique du Sud',
        emoji: '🍽️',
        price: 13.99,
        description: 'Viande hachée épicée sud-africaine',
        tags: ['Plats', 'Afrique du Sud']
    },
    {
        name: 'Poulet DG',
        category: 'Plats',
        cuisine: 'Cameroun',
        emoji: '🍗',
        price: 14.99,
        description: 'Poulet Directeur Général camerounais',
        tags: ['Plats', 'Cameroun', 'Poulet']
    },
    {
        name: 'Lentilles Marocaines',
        category: 'Plats',
        cuisine: 'Maroc',
        emoji: '🍲',
        price: 9.99,
        description: 'Aâdess ou 3dess - plat traditionnel',
        tags: ['Plats', 'Maroc', 'Végétalien']
    },
    {
        name: 'Navets Marocains',
        category: 'Plats',
        cuisine: 'Maroc',
        emoji: '🥬',
        price: 8.99,
        description: 'Navets saveur orientale',
        tags: ['Plats', 'Maroc']
    },
    {
        name: 'Boulettes Kefta',
        category: 'Plats',
        cuisine: 'Maroc',
        emoji: '🍙',
        price: 12.99,
        description: 'Kefta marocaine traditionelle',
        tags: ['Plats', 'Maroc']
    },
    {
        name: 'Bakbouka',
        category: 'Plats',
        cuisine: 'Algérie',
        emoji: '🍲',
        price: 13.99,
        description: 'Ragoût de tripes traditionnel',
        tags: ['Plats', 'Algérie']
    },
    {
        name: 'Dambou',
        category: 'Plats',
        cuisine: 'Niger',
        emoji: '🍚',
        price: 10.99,
        description: 'Couscous aux épinards',
        tags: ['Plats', 'Niger']
    },
    {
        name: 'Romazava',
        category: 'Plats',
        cuisine: 'Madagascar',
        emoji: '🥩',
        price: 14.99,
        description: 'Viande braisée malgache',
        tags: ['Plats', 'Madagascar']
    },
    {
        name: 'Ravitoto',
        category: 'Plats',
        cuisine: 'Madagascar',
        emoji: '🌿',
        price: 11.99,
        description: 'Feuilles malgaches avec viande',
        tags: ['Plats', 'Madagascar']
    },
    {
        name: 'Hen\'omby Ritra',
        category: 'Plats',
        cuisine: 'Madagascar',
        emoji: '🍖',
        price: 15.99,
        description: 'Boeuf braisé malgache',
        tags: ['Plats', 'Madagascar']
    },
    {
        name: 'Msemen',
        category: 'Plats',
        cuisine: 'Maroc',
        emoji: '🥖',
        price: 7.99,
        description: 'Crêpe feuilletée maghrébine',
        tags: ['Plats', 'Maroc', 'Pain']
    },

    // Pains
    {
        name: 'Tabouna',
        category: 'Pains',
        cuisine: 'Tunisie',
        emoji: '🥘',
        price: 4.99,
        description: 'Pain tunisien traditionnel',
        tags: ['Pains', 'Tunisie']
    },
    {
        name: 'Harcha',
        category: 'Pains',
        cuisine: 'Maroc',
        emoji: '🍰',
        price: 5.99,
        description: 'Gâteau de semoule marocain',
        tags: ['Pains', 'Maroc', 'Dessert']
    },
    {
        name: 'Batbout',
        category: 'Pains',
        cuisine: 'Maroc',
        emoji: '🥐',
        price: 3.99,
        description: 'Petit pain rond marocain',
        tags: ['Pains', 'Maroc']
    },
    {
        name: 'Injera',
        category: 'Pains',
        cuisine: 'Éthiopie',
        emoji: '🥞',
        price: 4.99,
        description: 'Galettes éthiopiennes sans gluten',
        tags: ['Pains', 'Éthiopie', 'Sans Gluten']
    },

    // Desserts
    {
        name: 'Baghrir',
        category: 'Desserts',
        cuisine: 'Maroc',
        emoji: '🥞',
        price: 6.99,
        description: 'Crêpes mille trous marocaines',
        tags: ['Desserts', 'Maroc']
    },
    {
        name: 'Mbouraké',
        category: 'Desserts',
        cuisine: 'Sénégal',
        emoji: '🍮',
        price: 5.99,
        description: 'Dessert au fromage blanc et arachide',
        tags: ['Desserts', 'Sénégal']
    },
    {
        name: 'Thiakry',
        category: 'Desserts',
        cuisine: 'Sénégal',
        emoji: '🍲',
        price: 5.99,
        description: 'Dégué - Dessert à la semoule de mil',
        tags: ['Desserts', 'Sénégal']
    },

    // Sauces
    {
        name: 'Sauce Piri Piri',
        category: 'Sauces',
        cuisine: 'Angola',
        emoji: '🌶️',
        price: 3.99,
        description: 'Sauce pimentée aux pili pili',
        tags: ['Sauces', 'Angola', 'Épicée']
    },

    // Boissons
    {
        name: 'Bouye',
        category: 'Boissons',
        cuisine: 'Sénégal',
        emoji: '🥤',
        price: 2.99,
        description: 'Jus de baobab traditionnel',
        tags: ['Boissons', 'Sénégal']
    },
    {
        name: 'Gnamankoudji',
        category: 'Boissons',
        cuisine: 'Mali',
        emoji: '🥛',
        price: 2.99,
        description: 'Jus de gingembre africain',
        tags: ['Boissons', 'Mali']
    },
    {
        name: 'Jus de Tamarin',
        category: 'Boissons',
        cuisine: 'Sénégal',
        emoji: '🍹',
        price: 2.99,
        description: 'Tomi Dji - Boisson rafraîchissante',
        tags: ['Boissons', 'Sénégal']
    },
    {
        name: 'Bissap',
        category: 'Boissons',
        cuisine: 'Sénégal',
        emoji: '🍵',
        price: 2.99,
        description: 'Jus d\'hibiscus traditionnel',
        tags: ['Boissons', 'Sénégal']
    }
];

// Categories
const categoriesData = [
    { name: 'Entrées', emoji: '🥗', count: 8 },
    { name: 'Plats', emoji: '🍲', count: 26 },
    { name: 'Pains', emoji: '🥖', count: 4 },
    { name: 'Desserts', emoji: '🍰', count: 3 },
    { name: 'Sauces', emoji: '🌶️', count: 7 },
    { name: 'Boissons', emoji: '🥤', count: 4 }
];

// Cuisines
const cuisinesData = [
    { name: 'Maroc', emoji: '🇲🇦', count: 12 },
    { name: 'Sénégal', emoji: '🇸🇳', count: 11 },
    { name: 'Côte d\'Ivoire', emoji: '🇨🇮', count: 5 },
    { name: 'Éthiopie', emoji: '🇪🇹', count: 3 },
    { name: 'Tunisie', emoji: '🇹🇳', count: 4 },
    { name: 'Cameroun', emoji: '🇨🇲', count: 3 },
    { name: 'Ghana', emoji: '🇬🇭', count: 2 },
    { name: 'Mali', emoji: '🇲🇱', count: 2 },
    { name: 'Kenya', emoji: '🇰🇪', count: 1 },
    { name: 'Algérie', emoji: '🇩🇿', count: 2 },
    { name: 'Madagascar', emoji: '🇲🇬', count: 4 },
    { name: 'Afrique du Sud', emoji: '🇿🇦', count: 1 },
    { name: 'Niger', emoji: '🇳🇪', count: 1 },
    { name: 'Bénin', emoji: '🇧🇯', count: 3 },
    { name: 'Mozambique', emoji: '🇲🇿', count: 1 },
    { name: 'Angola', emoji: '🇦🇴', count: 1 },
    { name: 'Congo', emoji: '🇨🇬', count: 2 },
    { name: 'Guinée', emoji: '🇬🇳', count: 2 },
    { name: 'Togo', emoji: '🇹🇬', count: 3 }
];
