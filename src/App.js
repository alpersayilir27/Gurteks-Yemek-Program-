import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Global menü state'i - tüm günlerin menüleri burada tutulacak
  const createInitialMenuData = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const menuData = {};

    // Bu ayın tüm günleri için varsayılan menü oluştur (5 yemek türü)
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${currentYear}-${currentMonth}-${day}`;
      menuData[dateKey] = {
        meals: [
          'Ana Yemek',
          'Garnitür',
          'Çorba',
          'Tatlı',
          'İçecek'
        ],
        costs: [0, 0, 0, 0, 0]
      };
    }

    return menuData;
  };

  // LocalStorage'dan veri yükle ve eski formatı yeniye dönüştür
  const loadMenuData = () => {
    try {
      const saved = localStorage.getItem('menuData');
      if (saved) {
        const data = JSON.parse(saved);

        // Eski format kontrolü ve dönüştürme
        const migratedData = {};
        Object.keys(data).forEach(dateKey => {
          if (Array.isArray(data[dateKey])) {
            // Eski format: sadece meals array'i
            migratedData[dateKey] = {
              meals: data[dateKey],
              costs: [0, 0, 0, 0, 0]
            };
          } else {
            // Yeni format: meals ve costs objeleri
            migratedData[dateKey] = data[dateKey];
          }
        });

        return migratedData;
      }
    } catch (error) {
      console.error('Menü verisi yüklenirken hata:', error);
    }
    return createInitialMenuData();
  };

  const [globalMenuData, setGlobalMenuData] = useState(loadMenuData());

  // Belirli bir günün menüsünü güncelle ve localStorage'a kaydet
  const updateDayMenu = (dateKey, meals, costs = null) => {
    const currentData = globalMenuData[dateKey] || { meals: [], costs: [] };
    const newData = {
      ...globalMenuData,
      [dateKey]: {
        meals: meals,
        costs: costs || currentData.costs || [0, 0, 0, 0, 0]
      }
    };
    setGlobalMenuData(newData);

    // LocalStorage'a kaydet
    try {
      localStorage.setItem('menuData', JSON.stringify(newData));
    } catch (error) {
      console.error('Menü verisi kaydedilirken hata:', error);
    }
  };

  // Belirli bir günün menüsünü al
  const getDayMenu = (date) => {
    const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const dayData = globalMenuData[dateKey];
    if (dayData && dayData.meals) {
      return dayData.meals;
    }
    return [
      'Ana Yemek',
      'Garnitür',
      'Çorba',
      'Tatlı',
      'İçecek'
    ];
  };

  // Giriş yapıldığında admin panelini göster
  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowAdminPanel(true);
  };

  // Çıkış yapıldığında ana sayfaya dön
  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowAdminPanel(false);
  };

  // Admin paneli gösteriliyorsa
  if (showAdminPanel && isLoggedIn) {
    return (
      <AdminPanel
        setIsLoggedIn={handleLogout}
        globalMenuData={globalMenuData}
        updateDayMenu={updateDayMenu}
      />
    );
  }

  // Normal ana sayfa
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={handleLogin} />

      {/* Afiyet Olsun Yazısı */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Afiyet Olsun
          </h1>
          <p className="text-xl text-white/90 mt-2">
            Haftalık menümüzden lezzetli yemeklerimizi keşfedin
          </p>
        </div>
      </div>

      <main className="flex-grow">
        <Hero
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={handleLogin}
          getDayMenu={getDayMenu}
          updateDayMenu={updateDayMenu}
          globalMenuData={globalMenuData}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;