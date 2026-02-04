# Africa Cuisine - Multilingual Recipe Website

A comprehensive, fully responsive African cuisine recipe website with multilingual support, online ordering, and secure payment processing.

## 🌍 Features

### Language Support
- **English** (EN) 🇬🇧
- **French** (FR) 🇫🇷
- **Spanish** (ES) 🇪🇸
- **Arabic** (AR) 🇪🇬

All content is fully translated with animated language switcher. RTL support included for Arabic.

### Recipe Management
- **50+ Traditional African Recipes** from 19 African countries
- Recipes organized by:
  - **Categories**: Appetizers, Main Courses, Breads, Desserts, Sauces, Beverages
  - **Cuisines**: Morocco, Senegal, Ivory Coast, Ethiopia, Tunisia, and more
- Each recipe includes:
  - Emoji representation
  - Description
  - Category and cuisine tags
  - Pricing information
  - Add to cart functionality

### Online Ordering System
- User-friendly order form with:
  - Customer information collection
  - Multi-select dish ordering
  - Special instructions field
  - Real-time order summary
  - Order total calculation

### Payment Methods
Three secure payment options:

1. **Credit/Debit Card**
   - Card number formatting
   - Expiry date validation
   - CVV security
   - Billing address
   - Real-time validation

2. **Bank Transfer**
   - Complete bank details
   - Unique reference number generation
   - Routing and SWIFT information

3. **Mobile Money**
   - Support for major African providers:
     - MTN Mobile Money
     - Airtel Money
     - Vodafone Cash
     - Orange Money

### Additional Features
- Smooth animations and transitions
- Responsive design (mobile, tablet, desktop)
- Search and filter functionality
- Order success confirmation
- Contact information
- Social media integration
- Professional footer

## 📁 File Structure

```
.
├── index.html           # Main HTML structure
├── styles.css          # Complete styling with animations
├── script.js           # Main application logic
├── translations.js     # Multilingual translations
├── recipes-data.js     # Recipe and cuisine data
└── README.md           # This file
```

## 🚀 How to Use

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or installation required

2. **Change Language**
   - Click any language button in the top navigation (EN, FR, ES, AR)
   - Language preference is automatically saved

3. **Browse Recipes**
   - Scroll through featured recipes
   - Click on categories to filter by type
   - Click on cuisines to filter by country
   - Hover over cards for additional details

4. **Place an Order**
   - Click "Order Online" in navigation or scroll to order section
   - Fill in your information
   - Select dishes using the multi-select dropdown (Ctrl/Cmd + Click)
   - Add special instructions if needed
   - Click "Proceed to Payment"

5. **Make Payment**
   - Choose your preferred payment method:
     - **Card**: Enter card details
     - **Bank**: Copy bank reference number
     - **Mobile Money**: Select provider and enter number
   - Complete the payment
   - Receive order confirmation

## 💳 Payment Information

### Bank Transfer Details
- **Bank Name**: Africa Commerce Bank
- **Account Name**: Africa Cuisine Inc.
- **Account Number**: 9876543210
- **Routing Number**: 987654
- **SWIFT Code**: ACAFUS33

### Mobile Money Providers
- MTN Mobile Money
- Airtel Money
- Vodafone Cash
- Orange Money

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #FF6B35;      /* Orange */
    --secondary-color: #004E89;    /* Blue */
    --accent-color: #F7B801;       /* Yellow */
}
```

### Recipes
Add or modify recipes in `recipes-data.js`:
```javascript
{
    name: 'Dish Name',
    category: 'Category',
    cuisine: 'Country',
    emoji: '🍲',
    price: 10.99,
    description: 'Description',
    tags: ['Tag1', 'Tag2']
}
```

### Translations
Add new languages in `translations.js`:
```javascript
const translations = {
    en: { /* English */ },
    fr: { /* French */ },
    // Add more languages here
};
```

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Design

- **Desktop**: Full featured experience
- **Tablet**: Optimized grid layout
- **Mobile**: Single column, touch-friendly buttons

## 🔒 Security Notes

This is a demonstration site. In production:
- Encrypt all payment information
- Use HTTPS connections
- Implement proper backend payment processing
- Validate all inputs on the server
- Store sensitive data securely

## 🎯 Featured Dishes

Some popular recipes included:

- **Couscous Marocain** - Traditional Moroccan couscous
- **Thieboudienne** - Senegalese fish and rice
- **Mafé** - Peanut sauce stew
- **Jollof Rice** - West African rice dish
- **Doro Wat** - Ethiopian chicken stew
- **Poulet Yassa** - Marinated Senegalese chicken
- **Harira** - Moroccan soup
- **Bobotie** - South African baked dish

...and 42 more authentic African recipes!

## 📞 Contact & Support

For more information:
- Email: info@africacuisine.com
- Phone: +1 (555) 123-4567
- Follow us on social media for updates and new recipes

## 📄 License

This website is open for educational and commercial use.

## 🎉 Acknowledgments

Recipes and information sourced from traditional African cuisine across the continent, celebrating the rich culinary heritage of Africa.

---

**Enjoy exploring the wonderful world of African cuisine! 🌍🍲**
