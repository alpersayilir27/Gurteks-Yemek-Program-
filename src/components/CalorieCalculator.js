import React, { useState, useEffect } from 'react';

// Genişletilmiş yemek kalori veritabanı
const FOOD_CALORIES = {
  // Çorbalar (100g başına)
  'mercimek çorbası': 85,
  'domates çorbası': 45,
  'tavuk çorbası': 65,
  'yayla çorbası': 75,
  'ezogelin çorbası': 90,
  'tarhana çorbası': 95,
  'şehriye çorbası': 70,
  'işkembe çorbası': 95,
  'paça çorbası': 110,
  'kelp çorbası': 40,
  'mantar çorbası': 55,
  'brokoli çorbası': 50,
  'sebze çorbası': 45,
  'düğün çorbası': 80,
  'çorba': 70, // varsayılan

  // Ana Yemekler - Et Yemekleri (100g başına)
  'tavuk döner': 250,
  'et döner': 280,
  'köfte': 220,
  'tavuk şiş': 180,
  'et sote': 200,
  'tavuk sote': 160,
  'kebap': 240,
  'adana kebap': 260,
  'urfa kebap': 250,
  'şiş kebap': 230,
  'tavuk kebap': 180,
  'piliç şiş': 175,
  'kuzu şiş': 280,
  'et kavurma': 290,
  'tavuk kavurma': 190,
  'dana rosto': 220,
  'kuzu rosto': 300,
  'biftek': 250,
  'antrikot': 280,
  'pirzola': 320,
  'tavuk but': 165,
  'tavuk göğüs': 140,

  // Ana Yemekler - Balık (100g başına)
  'balık': 150,
  'levrek': 120,
  'çupra': 130,
  'somon': 180,
  'ton balığı': 160,
  'hamsi': 140,
  'sardalya': 155,
  'palamut': 170,
  'lüfer': 145,
  'kalkan': 110,
  'barbunya': 125,

  // Ana Yemekler - Sebze Yemekleri (100g başına)
  'karnıyarık': 180,
  'dolma': 160,
  'güveç': 190,
  'imam bayıldı': 150,
  'patlıcan musakka': 200,
  'türlü': 120,
  'zeytinyağlı fasulye': 140,
  'zeytinyağlı enginar': 80,
  'zeytinyağlı dolma': 120,
  'ispanak': 90,
  'ıspanak yemeği': 110,
  'karnabahar': 70,
  'brokoli': 65,
  'kabak yemeği': 85,
  'pırasa': 95,
  'bamya': 105,
  'taze fasulye': 100,

  // Garnitürler (100g başına)
  'pilav': 130,
  'bulgur pilavı': 120,
  'makarna': 140,
  'spagetti': 145,
  'penne': 140,
  'fusilli': 142,
  'patates kızartması': 365,
  'patates püresi': 85,
  'fırın patates': 95,
  'haşlanmış patates': 75,
  'nohut': 164,
  'fasulye': 127,
  'mercimek': 116,
  'barbunya': 135,
  'börülce': 125,
  'bezelye': 90,
  'mısır': 110,
  'garnitür': 130, // varsayılan

  // Salatalar (100g başına)
  'çoban salatası': 35,
  'yeşil salata': 20,
  'mevsim salatası': 25,
  'turp salatası': 15,
  'havuç salatası': 30,
  'roka salatası': 18,
  'marul salatası': 15,
  'domates salatası': 22,
  'salatalık salatası': 12,
  'karışık salata': 28,
  'ton balıklı salata': 85,
  'tavuklu salata': 95,
  'peynirli salata': 65,
  'cevizli salata': 120,
  'közlenmiş patlıcan salatası': 45,
  'közlenmiş biber salatası': 35,
  'salata': 25, // varsayılan

  // Tatlılar (100g başına)
  'sütlaç': 120,
  'muhallebi': 110,
  'baklava': 520,
  'künefe': 380,
  'revani': 290,
  'şekerpare': 350,
  'tulumba': 320,
  'lokma': 280,
  'kadayıf': 400,
  'aşure': 150,
  'keşkül': 140,
  'kazandibi': 160,
  'profiterol': 450,
  'tiramisu': 380,
  'cheesecake': 420,
  'brownie': 480,
  'dondurma': 200,
  'meyve salatası': 60,
  'tatlı': 250, // varsayılan

  // İçecekler (100ml başına)
  'ayran': 35,
  'çay': 2,
  'kahve': 5,
  'türk kahvesi': 8,
  'cappuccino': 45,
  'latte': 55,
  'espresso': 3,
  'su': 0,
  'meyve suyu': 45,
  'portakal suyu': 42,
  'elma suyu': 48,
  'şeftali suyu': 50,
  'vişne suyu': 55,
  'limonata': 35,
  'gazoz': 40,
  'kola': 42,
  'içecek': 25, // varsayılan

  // Çeşitli Yemekler
  'börek': 280,
  'su böreği': 220,
  'sigara böreği': 320,
  'spanakli börek': 250,
  'peynirli börek': 290,
  'kıymalı börek': 310,
  'pizza': 266,
  'hamburger': 295,
  'sandviç': 180,
  'tost': 220,
  'omlet': 154,
  'menemen': 120,
  'sucuklu yumurta': 280,
  'peynirli omlet': 180,
  'pancake': 227,
  'waffle': 291,

  // Çorbalar - Ek
  'kelle paça': 110,
  'toyga çorbası': 65,
  'analı kızlı': 85,
  'bulgur çorbası': 90,
  'nohut çorbası': 95,

  // Türk Mutfağı Özel Yemekleri
  'mantı': 195,
  'lahmacun': 240,
  'pide': 260,
  'kıymalı pide': 290,
  'peynirli pide': 270,
  'sucuklu pide': 310,
  'döner': 265,
  'iskender': 320,
  'çiğ köfte': 180,
  'kumpir': 150,
  'balık ekmek': 220,
  'kokoreç': 350,
  'midye dolma': 85,
  'stuffed mussels': 85
};

// Yemek listesini export et
export { FOOD_CALORIES };

function CalorieCalculator({ meals, onCalorieUpdate }) {
  const [mealCalories, setMealCalories] = useState({});
  const [totalCalories, setTotalCalories] = useState(0);

  // Yemek adından kalori hesapla
  const calculateMealCalorie = (mealName) => {
    if (!mealName || mealName.trim() === '') return 0;

    const normalizedName = mealName.toLowerCase().trim();

    // Tam eşleşme ara
    if (FOOD_CALORIES[normalizedName]) {
      return FOOD_CALORIES[normalizedName];
    }

    // Kısmi eşleşme ara
    for (const [foodName, calories] of Object.entries(FOOD_CALORIES)) {
      if (normalizedName.includes(foodName) || foodName.includes(normalizedName)) {
        return calories;
      }
    }

    // Kategori bazlı varsayılan değerler
    if (normalizedName.includes('çorba')) return FOOD_CALORIES['çorba'];
    if (normalizedName.includes('salata')) return FOOD_CALORIES['salata'];
    if (normalizedName.includes('pilav') || normalizedName.includes('makarna')) return FOOD_CALORIES['garnitür'];
    if (normalizedName.includes('tatlı')) return FOOD_CALORIES['tatlı'];
    if (normalizedName.includes('içecek') || normalizedName.includes('ayran')) return FOOD_CALORIES['içecek'];

    // Varsayılan orta kalori değeri
    return 150;
  };

  // Yemeklerin kalorilerini hesapla
  useEffect(() => {
    const calories = {};
    let total = 0;

    meals.forEach((meal, index) => {
      const calorie = calculateMealCalorie(meal);
      calories[index] = calorie;
      total += calorie;
    });

    setMealCalories(calories);
    setTotalCalories(total);

    // Parent component'e toplam kaloriyi bildir
    if (onCalorieUpdate) {
      onCalorieUpdate(total);
    }
  }, [meals, onCalorieUpdate]);

  return (
    <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-gray-700 flex items-center">
          <span className="mr-2">🔥</span>
          Kalori Hesabı
        </h4>
        <div className="text-lg font-bold text-green-600">
          {totalCalories} kcal
        </div>
      </div>

      <div className="space-y-2">
        {meals.map((meal, index) => (
          <div key={index} className="flex justify-between items-center text-xs">
            <span className="text-gray-600 truncate flex-1 mr-2">
              {meal || 'Boş'}
            </span>
            <span className="text-green-600 font-medium">
              {mealCalories[index] || 0} kcal
            </span>
          </div>
        ))}
      </div>

      {totalCalories > 0 && (
        <div className="mt-3 pt-2 border-t border-green-200">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500">Öğünlük Önerilen: ~600-700 kcal</span>
            <div className="text-xs">
              <span className={`font-medium ${totalCalories < 400 ? 'text-orange-600' :
                totalCalories > 800 ? 'text-red-600' : 'text-green-600'
                }`}>
                {totalCalories < 400 ? 'Düşük' :
                  totalCalories > 800 ? 'Yüksek' : 'İdeal'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalorieCalculator;