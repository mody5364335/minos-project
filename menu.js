/* ============================================================
   PLACEHOLDER DATA: Mino's has not given us real prices, item
   descriptions, sizes, delivery fee, minimum order or hours.
   Everything marked "placeholder" below was invented for the demo.
   Replace the values here and the site updates by itself.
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
    id: "croissants",
    titleAr: "كرواسون ومعجنات",
    titleEn: "Croissants & Pastries",
    items: [
      {
        id: "pistachio-croissant",
        descAr: "كرواسون هش محشي كريمة فستق.", descEn: "Flaky croissant filled with pistachio cream.", sizeAr: "قطعة", sizeEn: "1 piece",
        price: 95,
        nameAr: "كرواسون بيستاشيو",
        nameEn: "Pistachio Croissant",
        img: "assets/pistachio.webp",
        imgAlt: "كرواسون بيستاشيو"
      },
      {
        id: "almond-croissant",
        descAr: "كرواسون بالزبدة محشي كريمة لوز ومغطى بشرائح اللوز.", descEn: "Buttery croissant with almond cream, topped with sliced almonds.", sizeAr: "قطعة", sizeEn: "1 piece",
        price: 85,
        nameAr: "كرواسون اللوز",
        nameEn: "Almond Croissant",
        img: "assets/almond.jpg",
        imgAlt: "Almond croissant"
      },
      {
        id: "butter-croissant",
        descAr: "كرواسون كلاسيك بالزبدة، يتقدم طازج.", descEn: "Classic butter croissant, served fresh.", sizeAr: "قطعة", sizeEn: "1 piece",
        price: 60,
        nameAr: "كرواسون",
        nameEn: "Butter Croissant",
        img: "assets/croissant.jpg",
        imgAlt: "كرواسون بالزبدة"
      }
    ]
  },
  {
    id: "cakes",
    titleAr: "كيك وحلويات",
    titleEn: "Cakes & Desserts",
    items: [
      {
        id: "tiramisu",
        descAr: "طبقات بسكويت بالقهوة وكريمة ماسكاربوني وكاكاو.", descEn: "Coffee-soaked layers with mascarpone cream and cocoa.", sizeAr: "شريحة", sizeEn: "1 slice",
        price: 110,
        nameAr: "تيراميسو",
        nameEn: "Tiramisu",
        img: "assets/tiramisu.jpg",
        imgAlt: "Slice of tiramisu"
      },
      {
        id: "swiss-roll",
        descAr: "رول إسفنج طري بحشو كريمة.", descEn: "Soft sponge roll with a cream filling.", sizeAr: "شريحة", sizeEn: "1 slice",
        price: 70,
        nameAr: "سويس رول",
        nameEn: "Swiss Roll",
        img: "assets/swiss-roll.jpg",
        imgAlt: "Slice of Swiss roll with cream filling"
      }
    ]
  },
  {
    id: "coffee",
    titleAr: "قهوة مختصة",
    titleEn: "Speciality Coffee",
    items: [
      {
        id: "latte-art",
        descAr: "إسبريسو مع حليب مبخّر ورسمة لاتيه آرت.", descEn: "Espresso with steamed milk and latte art.", sizeAr: "كوب 250 مل", sizeEn: "250 ml cup",
        price: 65,
        nameAr: "لاتيه",
        nameEn: "Latte",
        img: "assets/latte.webp",
        imgAlt: "Latte art in a white cup"
      },
      {
        id: "flat-white",
        descAr: "إسبريسو مضاعف مع حليب مبخّر ناعم.", descEn: "Double espresso with smooth steamed milk.", sizeAr: "كوب 200 مل", sizeEn: "200 ml cup",
        price: 60,
        nameAr: "فلات وايت",
        nameEn: "Flat White",
        img: "assets/flatwhite.jpg",
        imgAlt: "Flat white coffee"
      }
    ]
  },
  {
    id: "iced",
    titleAr: "مشروبات مثلجة ووافل",
    titleEn: "Iced Drinks & Waffles",
    items: [
      {
        id: "iced-coffee",
        descAr: "قهوة مثلجة مع حليب وكريمة.", descEn: "Iced coffee with milk and cream.", sizeAr: "كوب 350 مل", sizeEn: "350 ml cup",
        price: 70,
        nameAr: "آيس كوفي",
        nameEn: "Iced Coffee",
        img: "assets/iced-coffee.jpg",
        imgAlt: "Iced coffee with cream"
      },
      {
        id: "waffles",
        descAr: "وافل ساخن بالتوت والكريمة.", descEn: "Warm waffle with berries and cream.", sizeAr: "طبق", sizeEn: "1 plate",
        price: 110,
        nameAr: "وافل",
        nameEn: "Waffles",
        img: "assets/waffles.jpg",
        imgAlt: "Waffles with berries and cream"
      }
    ]
  }
];
