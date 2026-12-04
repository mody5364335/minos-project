/* ============================================================
   Menu items and prices: transcribed from Mino's printed menu
   (screenshots sent by the owner, Dec 3 2026). English names are
   translations. Delivery fee, minimum order, hours and zones below
   are still PLACEHOLDERS.
   ============================================================ */

window.MINO_INFO = {
  placeholder: true,
  deliveryFee: 25,            // EGP, placeholder
  minOrder: 100,              // EGP, items only, placeholder
  hoursAr: "يوميًا من 10 ص إلى 12 م",   // placeholder
  hoursEn: "Daily, 10 AM to 12 AM",      // placeholder
  zonesAr: "فاقوس وما حولها",            // placeholder
  zonesEn: "Faqus and nearby areas",     // placeholder
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Kafr+El+Adawy+St+Faqus+Sharqia+Egypt"
};

window.MINO_MENU = [
  {
    "id": "hot",
    "titleAr": "القهوة الساخنة",
    "titleEn": "Hot Coffee",
    "items": [
      {
        "id": "hot-1",
        "nameAr": "إسبريسو",
        "nameEn": "Espresso",
        "price": 60
      },
      {
        "id": "hot-2",
        "nameAr": "ماكياتو",
        "nameEn": "Macchiato",
        "price": 70
      },
      {
        "id": "hot-3",
        "nameAr": "أمريكانو",
        "nameEn": "Americano",
        "price": 70
      },
      {
        "id": "hot-4",
        "nameAr": "V60 ساخن",
        "nameEn": "Hot V60",
        "price": 120
      },
      {
        "id": "hot-5",
        "nameAr": "قهوة تركي (سينجل)",
        "nameEn": "Turkish Coffee (Single)",
        "price": 50
      },
      {
        "id": "hot-6",
        "nameAr": "قهوة تركي (دابل)",
        "nameEn": "Turkish Coffee (Double)",
        "price": 60
      },
      {
        "id": "hot-7",
        "nameAr": "كورتادو",
        "nameEn": "Cortado",
        "price": 75
      },
      {
        "id": "hot-8",
        "nameAr": "فلات وايت",
        "nameEn": "Flat White",
        "price": 80,
        "img": "assets/flatwhite.jpg",
        "imgAlt": "Flat White"
      },
      {
        "id": "hot-9",
        "nameAr": "لاتيه (ميديم)",
        "nameEn": "Latte (Medium)",
        "price": 80,
        "img": "assets/latte.webp",
        "imgAlt": "Latte (Medium)"
      },
      {
        "id": "hot-10",
        "nameAr": "لاتيه (لارج)",
        "nameEn": "Latte (Large)",
        "price": 90,
        "img": "assets/latte.webp",
        "imgAlt": "Latte (Large)"
      },
      {
        "id": "hot-11",
        "nameAr": "كابتشينو (ميديم)",
        "nameEn": "Cappuccino (Medium)",
        "price": 80
      },
      {
        "id": "hot-12",
        "nameAr": "كابتشينو (لارج)",
        "nameEn": "Cappuccino (Large)",
        "price": 90
      },
      {
        "id": "hot-13",
        "nameAr": "سبانش لاتيه",
        "nameEn": "Spanish Latte",
        "price": 110
      },
      {
        "id": "hot-14",
        "nameAr": "هوت شوكليت",
        "nameEn": "Hot Chocolate",
        "price": 110
      }
    ]
  },
  {
    "id": "cold",
    "titleAr": "القهوة الباردة",
    "titleEn": "Cold Coffee",
    "items": [
      {
        "id": "cold-1",
        "nameAr": "V60 بارد",
        "nameEn": "Cold V60",
        "price": 120
      },
      {
        "id": "cold-2",
        "nameAr": "كولد برو",
        "nameEn": "Cold Brew",
        "price": 110
      },
      {
        "id": "cold-3",
        "nameAr": "كراميل ماكياتو",
        "nameEn": "Caramel Macchiato",
        "price": 110
      },
      {
        "id": "cold-4",
        "nameAr": "آيس لاتيه",
        "nameEn": "Iced Latte",
        "price": 90,
        "img": "assets/iced-coffee.jpg",
        "imgAlt": "Iced Latte"
      },
      {
        "id": "cold-5",
        "nameAr": "آيس أمريكانو",
        "nameEn": "Iced Americano",
        "price": 75
      }
    ]
  },
  {
    "id": "signature",
    "titleAr": "المشروبات المميزة",
    "titleEn": "Signature Drinks",
    "items": [
      {
        "id": "signature-1",
        "nameAr": "تيراميسو لاتيه",
        "nameEn": "Tiramisu Latte",
        "price": 110
      },
      {
        "id": "signature-2",
        "nameAr": "سبانش لاتيه بالبندق",
        "nameEn": "Hazelnut Spanish Latte",
        "price": 110
      },
      {
        "id": "signature-3",
        "nameAr": "بوب كورن لاتيه",
        "nameEn": "Popcorn Latte",
        "price": 100
      },
      {
        "id": "signature-4",
        "nameAr": "سولتد كراميل لاتيه",
        "nameEn": "Salted Caramel Latte",
        "price": 110
      },
      {
        "id": "signature-5",
        "nameAr": "وايت موكا",
        "nameEn": "White Mocha",
        "price": 110
      },
      {
        "id": "signature-6",
        "nameAr": "بيستاشيو لاتيه",
        "nameEn": "Pistachio Latte",
        "price": 120
      },
      {
        "id": "signature-7",
        "nameAr": "لافندر لاتيه",
        "nameEn": "Lavender Latte",
        "price": 95
      },
      {
        "id": "signature-8",
        "nameAr": "بلاك لاتيه",
        "nameEn": "Black Latte",
        "price": 100
      },
      {
        "id": "signature-9",
        "nameAr": "بلاك سبانش لاتيه",
        "nameEn": "Black Spanish Latte",
        "price": 120
      }
    ]
  },
  {
    "id": "matcha",
    "titleAr": "الماتشا",
    "titleEn": "Matcha",
    "items": [
      {
        "id": "matcha-1",
        "nameAr": "ماتشا لاتيه",
        "nameEn": "Matcha Latte",
        "price": 140
      },
      {
        "id": "matcha-2",
        "nameAr": "كوكونت ماتشا",
        "nameEn": "Coconut Matcha",
        "price": 150
      },
      {
        "id": "matcha-3",
        "nameAr": "ستروبري ماتشا",
        "nameEn": "Strawberry Matcha",
        "price": 150
      },
      {
        "id": "matcha-4",
        "nameAr": "مانجو باشن ماتشا",
        "nameEn": "Mango Passion Matcha",
        "price": 150
      },
      {
        "id": "matcha-5",
        "nameAr": "سولتد فانيلا ماتشا",
        "nameEn": "Salted Vanilla Matcha",
        "price": 160
      },
      {
        "id": "matcha-6",
        "nameAr": "سولتد كراميل ماتشا",
        "nameEn": "Salted Caramel Matcha",
        "price": 150
      },
      {
        "id": "matcha-7",
        "nameAr": "بلو كروسان ماتشا",
        "nameEn": "Blue Croissant Matcha",
        "price": 160
      },
      {
        "id": "matcha-8",
        "nameAr": "وايت موكا ماتشا",
        "nameEn": "White Mocha Matcha",
        "price": 160
      },
      {
        "id": "matcha-9",
        "nameAr": "بيستاشيو ماتشا",
        "nameEn": "Pistachio Matcha",
        "price": 160
      }
    ]
  },
  {
    "id": "icedtea",
    "titleAr": "آيس تي",
    "titleEn": "Iced Tea",
    "items": [
      {
        "id": "icedtea-1",
        "nameAr": "آيس تي بيتش",
        "nameEn": "Peach Iced Tea",
        "price": 110
      },
      {
        "id": "icedtea-2",
        "nameAr": "آيس تي موهيتو",
        "nameEn": "Mojito Iced Tea",
        "price": 110
      },
      {
        "id": "icedtea-3",
        "nameAr": "ريد صن ست",
        "nameEn": "Red Sunset",
        "price": 120
      }
    ]
  },
  {
    "id": "mojito",
    "titleAr": "الموهيتو",
    "titleEn": "Mojito",
    "items": [
      {
        "id": "mojito-1",
        "nameAr": "موهيتو فروتي",
        "nameEn": "Fruity Mojito",
        "price": 120
      },
      {
        "id": "mojito-2",
        "nameAr": "موهيتو",
        "nameEn": "Mojito",
        "price": 110
      },
      {
        "id": "mojito-3",
        "nameAr": "بلو كوراسو",
        "nameEn": "Blue Curaçao",
        "price": 120
      }
    ]
  },
  {
    "id": "juices",
    "titleAr": "العصائر الطازجة",
    "titleEn": "Fresh Juices",
    "items": [
      {
        "id": "juices-1",
        "nameAr": "مانجو",
        "nameEn": "Mango",
        "price": 70
      },
      {
        "id": "juices-2",
        "nameAr": "فراولة",
        "nameEn": "Strawberry",
        "price": 70
      },
      {
        "id": "juices-3",
        "nameAr": "ليمون نعناع",
        "nameEn": "Lemon Mint",
        "price": 70
      },
      {
        "id": "juices-4",
        "nameAr": "مانجو برتقال",
        "nameEn": "Mango Orange",
        "price": 70
      },
      {
        "id": "juices-5",
        "nameAr": "رمان فراولة",
        "nameEn": "Pomegranate Strawberry",
        "price": 70
      }
    ]
  },
  {
    "id": "frappe",
    "titleAr": "الفرابيه",
    "titleEn": "Frappe",
    "items": [
      {
        "id": "frappe-1",
        "nameAr": "فرابيه (كل النكهات)",
        "nameEn": "Frappe (All Flavors)",
        "price": 120
      }
    ]
  },
  {
    "id": "redbull",
    "titleAr": "مشروبات ريد بول",
    "titleEn": "Red Bull Drinks",
    "items": [
      {
        "id": "redbull-1",
        "nameAr": "مشروبات ريد بول (كل النكهات)",
        "nameEn": "Red Bull Drinks (All Flavors)",
        "price": 140
      }
    ]
  },
  {
    "id": "bakery",
    "titleAr": "المخبوزات",
    "titleEn": "Bakery",
    "items": [
      {
        "id": "bakery-1",
        "nameAr": "كرواسون سادة",
        "nameEn": "Plain Croissant",
        "price": 55,
        "img": "assets/croissant.jpg",
        "imgAlt": "Plain Croissant"
      },
      {
        "id": "bakery-2",
        "nameAr": "كرواسون زعتر",
        "nameEn": "Zaatar Croissant",
        "price": 65
      },
      {
        "id": "bakery-3",
        "nameAr": "كرواسون لوز",
        "nameEn": "Almond Croissant",
        "price": 75,
        "img": "assets/almond.jpg",
        "imgAlt": "Almond Croissant"
      },
      {
        "id": "bakery-4",
        "nameAr": "كرواسون فستق",
        "nameEn": "Pistachio Croissant",
        "price": 100,
        "img": "assets/pistachio.webp",
        "imgAlt": "Pistachio Croissant"
      },
      {
        "id": "bakery-5",
        "nameAr": "باتيه جبنة وزعتر",
        "nameEn": "Cheese & Zaatar Patee",
        "price": 65
      },
      {
        "id": "bakery-6",
        "nameAr": "باتيه جبنة وزيتون",
        "nameEn": "Cheese & Olive Patee",
        "price": 65
      },
      {
        "id": "bakery-7",
        "nameAr": "كرواسون كريمي بسترمة",
        "nameEn": "Creamy Pastrami Croissant",
        "price": 80
      },
      {
        "id": "bakery-8",
        "nameAr": "دونتس فستق",
        "nameEn": "Pistachio Donut",
        "price": 70
      },
      {
        "id": "bakery-9",
        "nameAr": "دونتس نوتيلا",
        "nameEn": "Nutella Donut",
        "price": 60
      },
      {
        "id": "bakery-10",
        "nameAr": "دونتس لوتس",
        "nameEn": "Lotus Donut",
        "price": 60
      },
      {
        "id": "bakery-11",
        "nameAr": "دونتس كراميل",
        "nameEn": "Caramel Donut",
        "price": 60
      },
      {
        "id": "bakery-12",
        "nameAr": "سينابون نوتيلا",
        "nameEn": "Nutella Cinnabon",
        "price": 75
      },
      {
        "id": "bakery-13",
        "nameAr": "سينابون كراميل",
        "nameEn": "Caramel Cinnabon",
        "price": 75
      },
      {
        "id": "bakery-14",
        "nameAr": "كلوب ساندوتش",
        "nameEn": "Club Sandwich",
        "price": 120
      },
      {
        "id": "bakery-15",
        "nameAr": "كرواسون تركي وشيدر",
        "nameEn": "Turkey & Cheddar Croissant",
        "price": 120
      },
      {
        "id": "bakery-16",
        "nameAr": "كرواسون سلامي",
        "nameEn": "Salami Croissant",
        "price": 120
      }
    ]
  },
  {
    "id": "desserts",
    "titleAr": "الحلويات",
    "titleEn": "Desserts",
    "items": [
      {
        "id": "desserts-1",
        "nameAr": "سان سيباستيان تشيز كيك",
        "nameEn": "San Sebastian Cheesecake",
        "price": 100
      },
      {
        "id": "desserts-2",
        "nameAr": "بالتزار تربل موس",
        "nameEn": "Baltazar Triple Mousse",
        "price": 80
      },
      {
        "id": "desserts-3",
        "nameAr": "باسك شوكولاتة موس",
        "nameEn": "Basque Chocolate Mousse",
        "price": 100
      },
      {
        "id": "desserts-4",
        "nameAr": "تارت عين جمل",
        "nameEn": "Walnut Tart",
        "price": 85
      },
      {
        "id": "desserts-5",
        "nameAr": "تارت بلوبيري",
        "nameEn": "Blueberry Tart",
        "price": 85
      },
      {
        "id": "desserts-6",
        "nameAr": "موس فراولة",
        "nameEn": "Strawberry Mousse",
        "price": 80
      },
      {
        "id": "desserts-7",
        "nameAr": "موس أوريو",
        "nameEn": "Oreo Mousse",
        "price": 80
      },
      {
        "id": "desserts-8",
        "nameAr": "موس لوتس",
        "nameEn": "Lotus Mousse",
        "price": 80
      },
      {
        "id": "desserts-9",
        "nameAr": "موس كراميل",
        "nameEn": "Caramel Mousse",
        "price": 80
      },
      {
        "id": "desserts-10",
        "nameAr": "تيراميسو",
        "nameEn": "Tiramisu",
        "price": 85,
        "img": "assets/tiramisu.jpg",
        "imgAlt": "Tiramisu"
      },
      {
        "id": "desserts-11",
        "nameAr": "إكلير كراميل",
        "nameEn": "Caramel Eclair",
        "price": 70
      },
      {
        "id": "desserts-12",
        "nameAr": "إكلير نوتيلا",
        "nameEn": "Nutella Eclair",
        "price": 70
      },
      {
        "id": "desserts-13",
        "nameAr": "إكلير لوتس",
        "nameEn": "Lotus Eclair",
        "price": 70
      },
      {
        "id": "desserts-14",
        "nameAr": "شوكليت سويس رول",
        "nameEn": "Chocolate Swiss Roll",
        "price": 70
      },
      {
        "id": "desserts-15",
        "nameAr": "سويس رول فراولة",
        "nameEn": "Strawberry Swiss Roll",
        "price": 80
      }
    ]
  },
  {
    "id": "pizza",
    "titleAr": "البيتزا",
    "titleEn": "Pizza",
    "items": [
      {
        "id": "pizza-1",
        "nameAr": "بيتزا مارجريتا",
        "nameEn": "Margherita Pizza",
        "price": 140
      },
      {
        "id": "pizza-2",
        "nameAr": "بيتزا سلامي",
        "nameEn": "Salami Pizza",
        "price": 175
      },
      {
        "id": "pizza-3",
        "nameAr": "بيتزا مكس تشيز",
        "nameEn": "Mixed Cheese Pizza",
        "price": 170
      },
      {
        "id": "pizza-4",
        "nameAr": "بيتزا تشيكن باربيكيو",
        "nameEn": "Chicken BBQ Pizza",
        "price": 170
      },
      {
        "id": "pizza-5",
        "nameAr": "بيتزا خضار",
        "nameEn": "Vegetable Pizza",
        "price": 150
      },
      {
        "id": "pizza-6",
        "nameAr": "بيتزا تونة",
        "nameEn": "Tuna Pizza",
        "price": 170
      },
      {
        "id": "pizza-7",
        "nameAr": "بيتزا تشيكن رانش",
        "nameEn": "Chicken Ranch Pizza",
        "price": 190
      },
      {
        "id": "pizza-8",
        "nameAr": "بيتزا جمبري",
        "nameEn": "Shrimp Pizza",
        "price": 190
      },
      {
        "id": "pizza-9",
        "nameAr": "بيتزا سوسيس",
        "nameEn": "Sausage Pizza",
        "price": 170
      }
    ]
  }
];
