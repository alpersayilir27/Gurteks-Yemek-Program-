// Yemek maliyetleri (TL cinsinden, kişi başı)
export const FOOD_COSTS = {
  // Çorbalar (kişi başı maliyet)
  'mercimek çorbası': 2.50,
  'domates çorbası': 3.00,
  'tavuk çorbası': 4.50,
  'yayla çorbası': 3.50,
  'ezogelin çorbası': 2.80,
  'tarhana çorbası': 3.20,
  'şehriye çorbası': 2.00,
  'işkembe çorbası': 8.00,
  'paça çorbası': 12.00,
  'kelp çorbası': 2.50,
  'mantar çorbası': 4.00,
  'brokoli çorbası': 3.50,
  'sebze çorbası': 2.80,
  'düğün çorbası': 5.00,
  'çorba': 3.00, // varsayılan

  // Ana Yemekler - Et Yemekleri
  'tavuk döner': 18.00,
  'et döner': 25.00,
  'köfte': 15.00,
  'tavuk şiş': 16.00,
  'et sote': 22.00,
  'tavuk sote': 14.00,
  'kebap': 20.00,
  'adana kebap': 22.00,
  'urfa kebap': 21.00,
  'şiş kebap': 24.00,
  'tavuk kebap': 16.00,
  'piliç şiş': 15.00,
  'kuzu şiş': 28.00,
  'et kavurma': 26.00,
  'tavuk kavurma': 15.00,
  'dana rosto': 24.00,
  'kuzu rosto': 30.00,
  'biftek': 35.00,
  'antrikot': 40.00,
  'pirzola': 45.00,
  'tavuk but': 12.00,
  'tavuk göğüs': 14.00,

  // Ana Yemekler - Balık
  'balık': 20.00,
  'levrek': 25.00,
  'çupra': 22.00,
  'somon': 35.00,
  'ton balığı': 30.00,
  'hamsi': 15.00,
  'sardalya': 12.00,
  'palamut': 18.00,
  'lüfer': 20.00,
  'kalkan': 28.00,
  'barbunya': 16.00,

  // Ana Yemekler - Sebze Yemekleri
  'karnıyarık': 8.00,
  'dolma': 6.00,
  'güveç': 10.00,
  'imam bayıldı': 7.00,
  'patlıcan musakka': 9.00,
  'türlü': 5.00,
  'zeytinyağlı fasulye': 4.50,
  'zeytinyağlı enginar': 6.00,
  'zeytinyağlı dolma': 5.50,
  'ispanak': 4.00,
  'ıspanak yemeği': 4.50,
  'karnabahar': 3.50,
  'brokoli': 4.00,
  'kabak yemeği': 3.00,
  'pırasa': 4.00,
  'bamya': 5.00,
  'taze fasulye': 4.50,

  // Garnitürler
  'pilav': 3.00,
  'bulgur pilavı': 2.50,
  'makarna': 2.80,
  'spagetti': 3.20,
  'penne': 3.00,
  'fusilli': 3.10,
  'patates kızartması': 4.00,
  'patates püresi': 2.50,
  'fırın patates': 2.80,
  'haşlanmış patates': 2.00,
  'nohut': 3.50,
  'fasulye': 3.00,
  'mercimek': 2.50,
  'barbunya': 3.20,
  'börülce': 3.00,
  'bezelye': 4.00,
  'mısır': 3.50,
  'garnitür': 3.00, // varsayılan

  // Salatalar
  'çoban salatası': 4.00,
  'yeşil salata': 3.00,
  'mevsim salatası': 3.50,
  'turp salatası': 2.50,
  'havuç salatası': 2.80,
  'roka salatası': 4.50,
  'marul salatası': 2.50,
  'domates salatası': 3.00,
  'salatalık salatası': 2.00,
  'karışık salata': 4.00,
  'ton balıklı salata': 12.00,
  'tavuklu salata': 10.00,
  'peynirli salata': 6.00,
  'cevizli salata': 8.00,
  'közlenmiş patlıcan salatası': 5.00,
  'közlenmiş biber salatası': 4.50,
  'salata': 3.50, // varsayılan

  // Tatlılar
  'sütlaç': 4.00,
  'muhallebi': 3.50,
  'baklava': 8.00,
  'künefe': 12.00,
  'revani': 5.00,
  'şekerpare': 4.50,
  'tulumba': 5.50,
  'lokma': 4.00,
  'kadayıf': 7.00,
  'aşure': 3.00,
  'keşkül': 4.50,
  'kazandibi': 5.00,
  'profiterol': 8.00,
  'tiramisu': 10.00,
  'cheesecake': 12.00,
  'brownie': 6.00,
  'dondurma': 5.00,
  'meyve salatası': 4.00,
  'tatlı': 5.00, // varsayılan

  // İçecekler
  'ayran': 2.00,
  'çay': 1.00,
  'kahve': 3.00,
  'türk kahvesi': 4.00,
  'cappuccino': 8.00,
  'latte': 10.00,
  'espresso': 6.00,
  'su': 0.50,
  'meyve suyu': 4.00,
  'portakal suyu': 4.50,
  'elma suyu': 4.00,
  'şeftali suyu': 4.20,
  'vişne suyu': 5.00,
  'limonata': 3.00,
  'gazoz': 3.50,
  'kola': 4.00,
  'içecek': 3.00, // varsayılan

  // Çeşitli Yemekler
  'börek': 6.00,
  'su böreği': 5.00,
  'sigara böreği': 7.00,
  'spanakli börek': 5.50,
  'peynirli börek': 6.50,
  'kıymalı börek': 8.00,
  'pizza': 15.00,
  'hamburger': 18.00,
  'sandviç': 8.00,
  'tost': 6.00,
  'omlet': 5.00,
  'menemen': 6.00,
  'sucuklu yumurta': 8.00,
  'peynirli omlet': 6.50,
  'pancake': 7.00,
  'waffle': 8.00,

  // Çorbalar - Ek
  'kelle paça': 15.00,
  'toyga çorbası': 3.00,
  'analı kızlı': 4.00,
  'bulgur çorbası': 2.80,
  'nohut çorbası': 3.50,

  // Türk Mutfağı Özel Yemekleri
  'mantı': 8.00,
  'lahmacun': 6.00,
  'pide': 10.00,
  'kıymalı pide': 12.00,
  'peynirli pide': 9.00,
  'sucuklu pide': 11.00,
  'döner': 15.00,
  'iskender': 20.00,
  'çiğ köfte': 7.00,
  'kumpir': 8.00,
  'balık ekmek': 12.00,
  'kokoreç': 10.00,
  'midye dolma': 1.50,
  'stuffed mussels': 1.50
};

// İşçi sayısı
export const WORKER_COUNT = 2500;

// Maliyet hesaplama fonksiyonu
export const calculateMealCost = (mealName) => {
  if (!mealName || mealName.trim() === '' || mealName === 'Ana Yemek' || mealName === 'Garnitür' || mealName === 'Çorba' || mealName === 'Tatlı' || mealName === 'İçecek') {
    return 0;
  }

  const normalizedName = mealName.toLowerCase().trim();

  // Tam eşleşme ara
  if (FOOD_COSTS[normalizedName]) {
    return FOOD_COSTS[normalizedName];
  }

  // Kısmi eşleşme ara
  for (const [foodName, cost] of Object.entries(FOOD_COSTS)) {
    if (normalizedName.includes(foodName) || foodName.includes(normalizedName)) {
      return cost;
    }
  }

  // Kategori bazlı varsayılan değerler
  if (normalizedName.includes('çorba')) return FOOD_COSTS['çorba'];
  if (normalizedName.includes('salata')) return FOOD_COSTS['salata'];
  if (normalizedName.includes('pilav') || normalizedName.includes('makarna')) return FOOD_COSTS['garnitür'];
  if (normalizedName.includes('tatlı')) return FOOD_COSTS['tatlı'];
  if (normalizedName.includes('içecek') || normalizedName.includes('ayran')) return FOOD_COSTS['içecek'];

  // Varsayılan orta maliyet değeri
  return 5.00;
};

// Günlük toplam maliyet hesapla (kişi başı)
export const calculateDayTotalCost = (meals) => {
  return meals.reduce((total, meal) => total + calculateMealCost(meal), 0);
};

// Günlük toplam maliyet hesapla (tüm işçiler için)
export const calculateDayTotalCostForAllWorkers = (meals) => {
  const perPersonCost = calculateDayTotalCost(meals);
  return perPersonCost * WORKER_COUNT;
};