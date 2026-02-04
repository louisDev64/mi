// Multilingual translations
const translations = {
    en: {
        nav: {
            recipes: 'Recipes',
            cuisines: 'Cuisines',
            categories: 'Categories',
            order: 'Order Online',
            contact: 'Contact'
        },
        hero: {
            title: 'African Cuisine at Home!',
            subtitle: 'Discover the best of traditional African recipes',
            cta: 'Explore Recipes'
        },
        section: {
            recipes: 'Featured Recipes',
            cuisines: 'African Cuisines',
            categories: 'Recipe Categories',
            order: 'Order Online',
            contact: 'Contact Us'
        },
        order: {
            title: 'Place Your Order'
        },
        form: {
            name: 'Full Name',
            email: 'Email',
            phone: 'Phone Number',
            address: 'Delivery Address',
            items: 'Select Dishes',
            itemsHint: 'Hold Ctrl/Cmd to select multiple items',
            notes: 'Special Instructions',
            summary: 'Order Summary',
            proceed: 'Proceed to Payment',
            total: 'Total Amount',
            pay: 'Complete Payment',
            back: 'Back',
            cardName: 'Cardholder Name',
            cardNumber: 'Card Number',
            expiry: 'Expiry Date',
            cvv: 'CVV',
            billingAddress: 'Billing Address',
            mobileNumber: 'Mobile Number',
            provider: 'Service Provider'
        },
        payment: {
            title: 'Payment Information',
            card: 'Credit/Debit Card',
            bank: 'Bank Transfer',
            mobile: 'Mobile Money',
            bankDetails: 'Bank Transfer Details',
            bankName: 'Bank Name',
            accountName: 'Account Name',
            accountNumber: 'Account Number',
            routingNumber: 'Routing Number',
            swiftCode: 'SWIFT Code',
            reference: 'Reference Number'
        },
        contact: {
            email: 'Email',
            phone: 'Phone',
            social: 'Follow Us'
        },
        footer: {
            copyright: '© 2024 Africa Cuisine. All rights reserved.',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service',
            delivery: 'Delivery Info'
        },
        modal: {
            success: 'Order Placed Successfully!',
            close: 'Close'
        }
    },
    fr: {
        nav: {
            recipes: 'Recettes',
            cuisines: 'Cuisines',
            categories: 'Catégories',
            order: 'Commander en ligne',
            contact: 'Contact'
        },
        hero: {
            title: 'La Cuisine Africaine à la Maison!',
            subtitle: 'Découvrez le meilleur de la cuisine africaine traditionnelle',
            cta: 'Explorer les Recettes'
        },
        section: {
            recipes: 'Recettes en Vedette',
            cuisines: 'Cuisines Africaines',
            categories: 'Catégories de Recettes',
            order: 'Commander en ligne',
            contact: 'Nous Contacter'
        },
        order: {
            title: 'Passez votre Commande'
        },
        form: {
            name: 'Nom Complet',
            email: 'Email',
            phone: 'Numéro de Téléphone',
            address: 'Adresse de Livraison',
            items: 'Sélectionnez les Plats',
            itemsHint: 'Maintenez Ctrl/Cmd pour sélectionner plusieurs articles',
            notes: 'Instructions Spéciales',
            summary: 'Résumé de la Commande',
            proceed: 'Procéder au Paiement',
            total: 'Montant Total',
            pay: 'Terminer le Paiement',
            back: 'Retour',
            cardName: 'Nom du Titulaire',
            cardNumber: 'Numéro de Carte',
            expiry: 'Date d\'Expiration',
            cvv: 'Code CVV',
            billingAddress: 'Adresse de Facturation',
            mobileNumber: 'Numéro Mobile',
            provider: 'Fournisseur de Services'
        },
        payment: {
            title: 'Informations de Paiement',
            card: 'Carte Bancaire',
            bank: 'Virement Bancaire',
            mobile: 'Mobile Money',
            bankDetails: 'Détails du Virement Bancaire',
            bankName: 'Nom de la Banque',
            accountName: 'Nom du Compte',
            accountNumber: 'Numéro de Compte',
            routingNumber: 'Numéro de Routage',
            swiftCode: 'Code SWIFT',
            reference: 'Numéro de Référence'
        },
        contact: {
            email: 'Email',
            phone: 'Téléphone',
            social: 'Suivez-nous'
        },
        footer: {
            copyright: '© 2024 Africa Cuisine. Tous droits réservés.',
            privacy: 'Politique de Confidentialité',
            terms: 'Conditions de Service',
            delivery: 'Infos de Livraison'
        },
        modal: {
            success: 'Commande Passée avec Succès!',
            close: 'Fermer'
        }
    },
    es: {
        nav: {
            recipes: 'Recetas',
            cuisines: 'Cocinas',
            categories: 'Categorías',
            order: 'Pedir en Línea',
            contact: 'Contacto'
        },
        hero: {
            title: '¡Cocina Africana en Casa!',
            subtitle: 'Descubre lo mejor de la cocina africana tradicional',
            cta: 'Explorar Recetas'
        },
        section: {
            recipes: 'Recetas Destacadas',
            cuisines: 'Cocinas Africanas',
            categories: 'Categorías de Recetas',
            order: 'Pedir en Línea',
            contact: 'Contáctenos'
        },
        order: {
            title: 'Realiza tu Pedido'
        },
        form: {
            name: 'Nombre Completo',
            email: 'Correo Electrónico',
            phone: 'Número de Teléfono',
            address: 'Dirección de Entrega',
            items: 'Selecciona Platos',
            itemsHint: 'Mantén presionado Ctrl/Cmd para seleccionar múltiples artículos',
            notes: 'Instrucciones Especiales',
            summary: 'Resumen del Pedido',
            proceed: 'Proceder al Pago',
            total: 'Monto Total',
            pay: 'Completar Pago',
            back: 'Atrás',
            cardName: 'Nombre del Titular',
            cardNumber: 'Número de Tarjeta',
            expiry: 'Fecha de Vencimiento',
            cvv: 'CVV',
            billingAddress: 'Dirección de Facturación',
            mobileNumber: 'Número Móvil',
            provider: 'Proveedor de Servicios'
        },
        payment: {
            title: 'Información de Pago',
            card: 'Tarjeta de Crédito/Débito',
            bank: 'Transferencia Bancaria',
            mobile: 'Dinero Móvil',
            bankDetails: 'Detalles de Transferencia Bancaria',
            bankName: 'Nombre del Banco',
            accountName: 'Nombre de la Cuenta',
            accountNumber: 'Número de Cuenta',
            routingNumber: 'Número de Enrutamiento',
            swiftCode: 'Código SWIFT',
            reference: 'Número de Referencia'
        },
        contact: {
            email: 'Correo Electrónico',
            phone: 'Teléfono',
            social: 'Síguenos'
        },
        footer: {
            copyright: '© 2024 Africa Cuisine. Todos los derechos reservados.',
            privacy: 'Política de Privacidad',
            terms: 'Términos de Servicio',
            delivery: 'Información de Entrega'
        },
        modal: {
            success: '¡Pedido Realizado con Éxito!',
            close: 'Cerrar'
        }
    },
    ar: {
        nav: {
            recipes: 'الوصفات',
            cuisines: 'الأطباق',
            categories: 'الفئات',
            order: 'اطلب أونلاين',
            contact: 'اتصل بنا'
        },
        hero: {
            title: 'المطبخ الأفريقي في البيت!',
            subtitle: 'اكتشف أفضل الوصفات الأفريقية التقليدية',
            cta: 'استكشف الوصفات'
        },
        section: {
            recipes: 'الوصفات المميزة',
            cuisines: 'المطابخ الأفريقية',
            categories: 'فئات الوصفات',
            order: 'اطلب أونلاين',
            contact: 'اتصل بنا'
        },
        order: {
            title: 'ضع طلبك'
        },
        form: {
            name: 'الاسم الكامل',
            email: 'البريد الإلكتروني',
            phone: 'رقم الهاتف',
            address: 'عنوان التسليم',
            items: 'اختر الأطباق',
            itemsHint: 'اضغط على Ctrl/Cmd لتحديد عناصر متعددة',
            notes: 'تعليمات خاصة',
            summary: 'ملخص الطلب',
            proceed: 'المتابعة إلى الدفع',
            total: 'الحد الأدنى',
            pay: 'إتمام الدفع',
            back: 'رجوع',
            cardName: 'اسم صاحب البطاقة',
            cardNumber: 'رقم البطاقة',
            expiry: 'تاريخ الانتهاء',
            cvv: 'رمز التحقق',
            billingAddress: 'عنوان الفاتورة',
            mobileNumber: 'رقم الهاتف المحمول',
            provider: 'مزود الخدمة'
        },
        payment: {
            title: 'معلومات الدفع',
            card: 'بطاقة الائتمان/الخصم',
            bank: 'تحويل بنكي',
            mobile: 'محفظة رقمية',
            bankDetails: 'تفاصيل التحويل البنكي',
            bankName: 'اسم البنك',
            accountName: 'اسم الحساب',
            accountNumber: 'رقم الحساب',
            routingNumber: 'رقم التوجيه',
            swiftCode: 'كود SWIFT',
            reference: 'رقم المرجع'
        },
        contact: {
            email: 'البريد الإلكتروني',
            phone: 'الهاتف',
            social: 'متابعتنا'
        },
        footer: {
            copyright: '© 2024 Africa Cuisine. جميع الحقوق محفوظة.',
            privacy: 'سياسة الخصوصية',
            terms: 'شروط الخدمة',
            delivery: 'معلومات التسليم'
        },
        modal: {
            success: 'تم تقديم الطلب بنجاح!',
            close: 'إغلاق'
        }
    }
};

// Function to set language
function setLanguage(lang) {
    localStorage.setItem('language', lang);
    updateLanguageButtons(lang);
    translatePage(lang);
    updateTextDirection(lang);
}

// Function to update language buttons
function updateLanguageButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Function to translate the page
function translatePage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let text = translations[lang];
        
        for (let key of keys) {
            text = text[key];
        }
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    });
}

// Function to update text direction
function updateTextDirection(lang) {
    const html = document.documentElement;
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.lang = 'ar';
    } else {
        html.setAttribute('dir', 'ltr');
        html.lang = lang;
    }
}

// Initialize language switcher
document.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});
