import React, { useState } from 'react';

function Hero({ isLoggedIn, setIsLoggedIn, getDayMenu, updateDayMenu, globalMenuData }) {
  // Haftalık takvimi de Eylül 2025'ten başlat
  const [currentWeek, setCurrentWeek] = useState(() => {
    const now = new Date();
    if (now.getFullYear() < 2025 || (now.getFullYear() === 2025 && now.getMonth() < 8)) {
      return new Date(2025, 8, 1); // Eylül 2025
    }
    return now;
  });
  // Eylül 2025'ten başlat
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    if (now.getFullYear() < 2025 || (now.getFullYear() === 2025 && now.getMonth() < 8)) {
      return new Date(2025, 8, 1); // Eylül 2025
    }
    return now;
  });

  // Haftanın günlerini al
  const getWeekDays = (date) => {
    const week = [];
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Pazartesi başlangıç
    startOfWeek.setDate(diff);

    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      week.push(currentDay);
    }
    return week;
  };

  const weekDays = getWeekDays(currentWeek);
  const today = new Date();
  const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

  // Bugünün hangi gün olduğunu kontrol et
  const isSameDay = (date1, date2) => {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  };

  // Varsayılan menü öğeleri
  const defaultMenuItems = ['Ana Yemek', 'Garnitür', 'Çorba', 'Tatlı', 'İçecek'];

  // Türkçe ay ve gün isimleri
  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  // Aylık takvim için günleri oluştur
  const getMonthDays = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthDays = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const dateKey = `${year}-${month}-${day}`;
      const dayData = globalMenuData?.[dateKey];
      
      monthDays.push({
        day: day,
        date: currentDate,
        dateKey: dateKey,
        dayName: dayNames[currentDate.getDay() === 0 ? 6 : currentDate.getDay() - 1],
        meals: dayData?.meals || defaultMenuItems,
        costs: dayData?.costs || [0, 0, 0, 0, 0]
      });
    }
    
    return monthDays;
  };

  const monthDays = getMonthDays(currentMonth);



  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Haftalık Program Bölümü */}
      <section id="weekly-program" className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Haftalık Yemek Programı</h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
        </div>

        {/* Hafta Navigasyonu */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => {
              const prevWeek = new Date(currentWeek);
              prevWeek.setDate(currentWeek.getDate() - 7);
              // 1 Eylül 2025'ten öncesine gitmeyi engelle
              const septemberFirst2025 = new Date(2025, 8, 1); // Eylül = 8 (0-indexed)
              if (prevWeek >= septemberFirst2025) {
                setCurrentWeek(prevWeek);
              }
            }}
            disabled={(() => {
              const prevWeek = new Date(currentWeek);
              prevWeek.setDate(currentWeek.getDate() - 7);
              const septemberFirst2025 = new Date(2025, 8, 1);
              return prevWeek < septemberFirst2025;
            })()}
            className={`px-4 py-2 rounded-lg transition duration-200 ${
              (() => {
                const prevWeek = new Date(currentWeek);
                prevWeek.setDate(currentWeek.getDate() - 7);
                const septemberFirst2025 = new Date(2025, 8, 1);
                return prevWeek < septemberFirst2025;
              })()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-yellow-500 hover:bg-yellow-600 text-white'
            }`}
          >
            ← Önceki Hafta
          </button>

          <h3 className="text-xl font-bold text-gray-800">
            {weekDays[0].toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })} - {' '}
            {weekDays[6].toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </h3>

          <button
            onClick={() => {
              const nextWeek = new Date(currentWeek);
              nextWeek.setDate(currentWeek.getDate() + 7);
              setCurrentWeek(nextWeek);
            }}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            Sonraki Hafta →
          </button>
        </div>

        {/* Haftalık Menü Kartları */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {weekDays.map((day, index) => {
            const isToday = isSameDay(day, today);
            const dayMenu = getDayMenu(day);

            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${isToday ? 'ring-4 ring-yellow-400 transform scale-105' : ''
                  }`}
              >
                {/* Gün Başlığı */}
                <div className={`px-3 py-3 ${isToday ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gray-50'}`}>
                  <h3 className={`text-sm font-bold text-center ${isToday ? 'text-white' : 'text-gray-800'}`}>
                    {dayNames[index]}
                  </h3>
                  <p className={`text-xs text-center ${isToday ? 'text-white/90' : 'text-gray-600'}`}>
                    {day.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}
                  </p>
                  {isToday && (
                    <div className="text-center mt-1">
                      <span className="bg-white/20 text-white text-xs px-1 py-0.5 rounded-full">
                        BUGÜN
                      </span>
                    </div>
                  )}
                </div>

                {/* Menü Öğeleri */}
                <div className="p-3">
                  <div className="space-y-2">
                    {dayMenu.map((mealName, itemIndex) => {
                      const isDefaultName = !mealName || mealName === defaultMenuItems[itemIndex];
                      
                      // Sadece girilen yemekleri göster, default olanları gösterme
                      if (isDefaultName) return null;

                      return (
                        <div key={itemIndex} className="bg-gray-50 rounded-lg p-3 mb-2">
                          <div className="text-sm font-medium leading-relaxed text-gray-800">
                            {mealName}
                          </div>
                        </div>
                      );
                    }).filter(Boolean)}
                    
                    {/* Eğer hiç yemek girilmemişse boş mesaj göster */}
                    {dayMenu.every((meal, index) => !meal || meal === defaultMenuItems[index]) && (
                      <div className="text-center py-4">
                        <div className="text-gray-400 text-sm italic">
                          Menü henüz belirlenmedi
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bugün ise özel işaret */}
                  {isToday && (
                    <div className="mt-2">
                      <div className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white py-1 px-2 rounded text-xs font-medium text-center">
                        🍽️ Bugün
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Afiyet Olsun Bölümü */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 py-12 mb-16 rounded-2xl">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">
            Afiyet Olsun
          </h2>
          <p className="text-xl text-white/90 mb-6">
            Aylık menümüzden lezzetli yemeklerimizi keşfedin
          </p>
          <div className="flex justify-center space-x-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-white font-medium">🍽️ Günlük Menü</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-white font-medium">👨‍🍳 Taze Malzemeler</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-white font-medium">❤️ Sağlıklı Beslenme</span>
            </div>
          </div>
        </div>
      </div>

      {/* Aylık Program Bölümü */}
      <section id="monthly-program" className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Aylık Yemek Programı</h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>
        </div>

        {/* Ay Navigasyonu */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => {
              const prevMonth = new Date(currentMonth);
              prevMonth.setMonth(currentMonth.getMonth() - 1);
              // Eylül 2025'ten öncesine gitmeyi engelle
              if (prevMonth.getFullYear() > 2025 || (prevMonth.getFullYear() === 2025 && prevMonth.getMonth() >= 8)) {
                setCurrentMonth(prevMonth);
              }
            }}
            disabled={currentMonth.getFullYear() === 2025 && currentMonth.getMonth() === 8}
            className={`px-4 py-2 rounded-lg transition duration-200 ${
              currentMonth.getFullYear() === 2025 && currentMonth.getMonth() === 8
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            ← Önceki Ay
          </button>

          <h3 className="text-xl font-bold text-gray-800">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>

          <button
            onClick={() => {
              const nextMonth = new Date(currentMonth);
              nextMonth.setMonth(currentMonth.getMonth() + 1);
              setCurrentMonth(nextMonth);
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
          >
            Sonraki Ay →
          </button>
        </div>

        {/* Aylık Kart Görünümü */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {monthDays.map((dayData, index) => {
            const isToday = isSameDay(dayData.date, today);
            const hasMenu = dayData.meals.some((meal, idx) => meal && meal !== defaultMenuItems[idx]);
            
            return (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${
                  isToday ? 'ring-4 ring-blue-400 transform scale-105' : ''
                }`}
              >
                {/* Gün Başlığı */}
                <div className={`px-4 py-3 ${isToday ? 'bg-gradient-to-r from-blue-400 to-blue-600' : 'bg-gray-50'}`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className={`text-lg font-bold ${isToday ? 'text-white' : 'text-gray-800'}`}>
                        {dayData.day}
                      </h3>
                      <p className={`text-sm ${isToday ? 'text-white/90' : 'text-gray-600'}`}>
                        {dayData.dayName}
                      </p>
                    </div>
                    {isToday && (
                      <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full font-medium">
                        BUGÜN
                      </span>
                    )}
                  </div>
                </div>

                {/* Menü Öğeleri */}
                <div className="p-4">
                  {hasMenu ? (
                    <div className="space-y-2">
                      {dayData.meals.map((meal, mealIndex) => {
                        const isDefaultName = !meal || meal === defaultMenuItems[mealIndex];
                        if (isDefaultName) return null;
                        
                        return (
                          <div key={mealIndex} className="bg-gray-50 rounded-lg p-2">
                            <div className="text-sm font-medium text-gray-800 leading-relaxed">
                              {meal}
                            </div>
                          </div>
                        );
                      }).filter(Boolean)}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <div className="text-gray-400 text-sm italic">
                        Menü henüz belirlenmedi
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Hero;