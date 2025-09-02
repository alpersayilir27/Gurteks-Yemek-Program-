import React, { useState } from 'react';
import { WORKER_COUNT } from './FoodCosts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function AdminPanel({ setIsLoggedIn, globalMenuData, updateDayMenu }) {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // Türkçe ay isimleri
  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  // Türkçe gün isimleri - Pazartesi'den başlayacak şekilde
  const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

  // Bu ayın tüm günlerini oluştur - global state'den menüleri al
  const createMonthDays = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthDays = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      // JavaScript'te Pazar = 0, Pazartesi = 1, ... Cumartesi = 6
      // Bizim array'imizde Pazartesi = 0, Salı = 1, ... Pazar = 6
      const jsDay = date.getDay();
      const ourDayIndex = jsDay === 0 ? 6 : jsDay - 1; // Pazar'ı sona taşı
      const dayName = dayNames[ourDayIndex];
      const dateKey = `${currentYear}-${currentMonth}-${day}`;

      const dayData = globalMenuData[dateKey];
      monthDays.push({
        day: day,
        dayName: dayName,
        date: date.toLocaleDateString('tr-TR'),
        dateKey: dateKey,
        meals: dayData?.meals || [
          'Ana Yemek',
          'Garnitür',
          'Çorba',
          'Tatlı',
          'İçecek'
        ],
        costs: dayData?.costs || [0, 0, 0, 0, 0]
      });
    }

    return monthDays;
  };

  const monthDays = createMonthDays();
  const [selectedDay, setSelectedDay] = useState(null);
  const [editingMeals, setEditingMeals] = useState([]);
  const [editingCosts, setEditingCosts] = useState([]); // Yemek maliyetleri

  // Yemek türleri tanımla (sıralı)
  const MEAL_TYPES = [
    { name: 'Ana Yemek', key: 'anaYemek' },
    { name: 'Garnitür', key: 'garnitur' },
    { name: 'Çorba', key: 'corba' },
    { name: 'Tatlı', key: 'tatli' },
    { name: 'İçecek', key: 'icecek' }
  ];





  const handleDaySelect = (dayIndex) => {
    setSelectedDay(dayIndex);
    const dayMeals = [...monthDays[dayIndex].meals];
    const dayCosts = [...monthDays[dayIndex].costs];

    // Eğer 5 yemek yoksa eksikleri boş string ile tamamla
    while (dayMeals.length < 5) {
      dayMeals.push('');
    }
    // Eğer 5'ten fazla yemek varsa ilk 5'ini al
    setEditingMeals(dayMeals.slice(0, 5));

    // Maliyetleri de ayarla
    while (dayCosts.length < 5) {
      dayCosts.push(0);
    }
    setEditingCosts(dayCosts.slice(0, 5));
  };

  const handleMealChange = (mealIndex, value) => {
    const newMeals = [...editingMeals];
    newMeals[mealIndex] = value;
    setEditingMeals(newMeals);
  };

  const handleCostChange = (mealIndex, value) => {
    const newCosts = [...editingCosts];
    newCosts[mealIndex] = parseFloat(value) || 0;
    setEditingCosts(newCosts);
  };

  // Artık sabit 5 yemek türü olduğu için bu fonksiyonlar gerekli değil
  // const addMeal = () => {
  //   setEditingMeals([...editingMeals, '']);
  // };

  // const removeMeal = (mealIndex) => {
  //   const newMeals = editingMeals.filter((_, i) => i !== mealIndex);
  //   setEditingMeals(newMeals);
  // };

  const saveMeals = () => {
    // Global state'i güncelle
    const dayData = monthDays[selectedDay];
    updateDayMenu(dayData.dateKey, [...editingMeals], [...editingCosts]);
    setSelectedDay(null);
    setEditingMeals([]);
    setEditingCosts([]);
  };

  const cancelEdit = () => {
    setSelectedDay(null);
    setEditingMeals([]);
    setEditingCosts([]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Türkçe karakterleri ASCII'ye dönüştür
  const turkishToAscii = (text) => {
    const turkishChars = {
      'ç': 'c', 'Ç': 'C',
      'ğ': 'g', 'Ğ': 'G',
      'ı': 'i', 'I': 'I',
      'İ': 'I', 'i': 'i',
      'ö': 'o', 'Ö': 'O',
      'ş': 's', 'Ş': 'S',
      'ü': 'u', 'Ü': 'U'
    };

    return text.replace(/[çÇğĞıIİiöÖşŞüÜ]/g, (match) => turkishChars[match] || match);
  };

  // PDF export fonksiyonları
  const exportWeeklyPDF = () => {
    // jsPDF'i yatay modda başlat
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });

    // Başlık
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(turkishToAscii('Gurteks Iplik'), doc.internal.pageSize.getWidth() / 2, 60, { align: 'center' });
    doc.setFontSize(16);
    doc.text(turkishToAscii('Haftalik Yemek Programi'), doc.internal.pageSize.getWidth() / 2, 90, { align: 'center' });

    // Tarih aralığı hesapla (bu haftanın pazartesi-pazar)
    const today = new Date();
    const currentDay = today.getDay();
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    doc.setFontSize(13);
    doc.text(`${monday.toLocaleDateString('tr-TR')} - ${sunday.toLocaleDateString('tr-TR')}`, doc.internal.pageSize.getWidth() / 2, 115, { align: 'center' });

    // Haftalık tablo verilerini hazırla
    const weekData = [];
    const headers = [turkishToAscii('Gun'), turkishToAscii('Ana Yemek'), turkishToAscii('Garnitur'), turkishToAscii('Corba'), turkishToAscii('Tatli'), turkishToAscii('Icecek')];
    const turkishDayNames = ['Pazartesi', 'Sali', 'Carsamba', 'Persembe', 'Cuma', 'Cumartesi', 'Pazar'];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(monday);
      currentDate.setDate(monday.getDate() + i);
      const dateKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}-${currentDate.getDate()}`;
      const dayData = globalMenuData[dateKey];
      const dayMeals = dayData?.meals || [];
      const row = [
        `${turkishToAscii(turkishDayNames[i])}\n${currentDate.toLocaleDateString('tr-TR')}`,
        (dayMeals[0] && dayMeals[0] !== 'Ana Yemek') ? turkishToAscii(dayMeals[0]) : '-',
        (dayMeals[1] && dayMeals[1] !== 'Garnitür') ? turkishToAscii(dayMeals[1]) : '-',
        (dayMeals[2] && dayMeals[2] !== 'Çorba') ? turkishToAscii(dayMeals[2]) : '-',
        (dayMeals[3] && dayMeals[3] !== 'Tatlı') ? turkishToAscii(dayMeals[3]) : '-',
        (dayMeals[4] && dayMeals[4] !== 'İçecek') ? turkishToAscii(dayMeals[4]) : '-'
      ];
      weekData.push(row);
    }

    // Tablo oluştur
    autoTable(doc, {
      head: [headers],
      body: weekData,
      startY: 140,
      styles: {
        font: 'helvetica',
        fontSize: 12,
        cellPadding: 6,
        halign: 'center',
        valign: 'middle',
        textColor: [0, 0, 0],
      },
      headStyles: {
        fillColor: [255, 193, 7],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        font: 'helvetica',
      },
      columnStyles: {
        0: { cellWidth: 80 },
        1: { cellWidth: 100 },
        2: { cellWidth: 100 },
        3: { cellWidth: 100 },
        4: { cellWidth: 100 },
        5: { cellWidth: 100 }
      }
    });

    // Alt bilgi sadece hazırlanma tarihi
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFontSize(11);
    doc.text(turkishToAscii(`Hazirlanma Tarihi: ${new Date().toLocaleDateString('tr-TR')}`), doc.internal.pageSize.getWidth() / 2, finalY, { align: 'center' });

    // PDF'i indir
    doc.save(`Haftalik_Yemek_Programi_${monday.toLocaleDateString('tr-TR').replace(/\./g, '_')}.pdf`);
  };

  const exportMonthlyPDF = () => {
    const doc = new jsPDF('landscape'); // Yatay sayfa

    // Başlık
    doc.setFontSize(18);
    doc.text(turkishToAscii('GURTEKS IPLIK'), 148, 20, { align: 'center' });
    doc.setFontSize(14);
    doc.text(turkishToAscii(`${monthNames[currentMonth]} ${currentYear} - Aylik Yemek Programi`), 148, 30, { align: 'center' });

    // Aylık tablo verilerini hazırla
    const monthData = [];
    const headers = [turkishToAscii('Tarih'), turkishToAscii('Gun'), turkishToAscii('Ana Yemek'), turkishToAscii('Garnitur'), turkishToAscii('Corba'), turkishToAscii('Tatli'), turkishToAscii('Icecek')];

    monthDays.forEach(dayData => {
      const row = [
        dayData.day.toString(),
        turkishToAscii(dayData.dayName),
        (dayData.meals[0] && dayData.meals[0] !== 'Ana Yemek') ? turkishToAscii(dayData.meals[0]) : '-',
        (dayData.meals[1] && dayData.meals[1] !== 'Garnitür') ? turkishToAscii(dayData.meals[1]) : '-',
        (dayData.meals[2] && dayData.meals[2] !== 'Çorba') ? turkishToAscii(dayData.meals[2]) : '-',
        (dayData.meals[3] && dayData.meals[3] !== 'Tatlı') ? turkishToAscii(dayData.meals[3]) : '-',
        (dayData.meals[4] && dayData.meals[4] !== 'İçecek') ? turkishToAscii(dayData.meals[4]) : '-'
      ];
      monthData.push(row);
    });

    // Tablo oluştur
    autoTable(doc, {
      head: [headers],
      body: monthData,
      startY: 40,
      styles: {
        fontSize: 8,
        cellPadding: 2,
        halign: 'center',
        valign: 'middle'
      },
      headStyles: {
        fillColor: [255, 193, 7],
        textColor: [0, 0, 0],
        fontStyle: 'bold'
      },
      columnStyles: {
        0: { cellWidth: 20 },
        1: { cellWidth: 25 },
        2: { cellWidth: 40 },
        3: { cellWidth: 40 },
        4: { cellWidth: 40 },
        5: { cellWidth: 40 },
        6: { cellWidth: 40 }
      }
    });

    // Alt bilgi
    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(10);
    doc.text(turkishToAscii(`Hazirlanma Tarihi: ${new Date().toLocaleDateString('tr-TR')}`), 148, finalY + 10, { align: 'center' });

    // PDF'i indir
    doc.save(turkishToAscii(`Aylik_Yemek_Programi_${monthNames[currentMonth]}_${currentYear}.pdf`));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Yönetici Paneli - {monthNames[currentMonth]} {currentYear}
          </h1>

          <div className="flex items-center space-x-3">
            {/* PDF Export Butonları */}
            <div className="flex space-x-2">
              <button
                onClick={exportWeeklyPDF}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Haftalık PDF</span>
              </button>

              <button
                onClick={exportMonthlyPDF}
                className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Aylık PDF</span>
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sol Taraf - Günler Listesi */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                {monthNames[currentMonth]} Ayı Menü Takvimi
              </h2>

              <div className="grid grid-cols-7 gap-2 mb-4">
                {/* Gün başlıkları */}
                {dayNames.map((dayName, index) => (
                  <div key={index} className="text-center font-semibold text-gray-600 py-2 text-sm">
                    {dayName.slice(0, 3)}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {/* Boş hücreler (ayın ilk gününden önceki) - Pazartesi başlangıçlı */}
                {(() => {
                  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
                  const emptyDays = firstDay === 0 ? 6 : firstDay - 1; // Pazar = 6 boş gün, Pazartesi = 0 boş gün
                  return Array.from({ length: emptyDays }, (_, i) => (
                    <div key={`empty-${i}`} className="h-16"></div>
                  ));
                })()}

                {/* Ay günleri */}
                {monthDays.map((dayData, index) => {
                  const isToday = dayData.day === today.getDate() &&
                    currentMonth === today.getMonth() &&
                    currentYear === today.getFullYear();
                  const dayTotalCost = (dayData.costs || []).reduce((total, cost) => total + cost, 0) * WORKER_COUNT;

                  return (
                    <button
                      key={index}
                      onClick={() => handleDaySelect(index)}
                      className={`h-24 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${selectedDay === index
                        ? 'border-yellow-500 bg-yellow-100'
                        : isToday
                          ? 'border-blue-500 bg-blue-100'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                    >
                      <div className="text-center p-1">
                        <div className={`font-semibold ${selectedDay === index ? 'text-yellow-800' :
                          isToday ? 'text-blue-800' : 'text-gray-800'
                          }`}>
                          {dayData.day}
                        </div>
                        <div className="text-xs text-gray-600 mb-1">
                          {dayData.dayName.slice(0, 3)}
                        </div>
                        <div className="text-xs text-blue-600 font-medium">
                          {dayTotalCost > 0 ? `${(dayTotalCost / 1000).toFixed(0)}K TL` : '-'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sağ Taraf - Menü Düzenleme */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              {selectedDay !== null ? (
                <>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    {monthDays[selectedDay].day} {monthNames[currentMonth]} - {monthDays[selectedDay].dayName}
                  </h3>

                  <div className="space-y-4 mb-6">
                    {editingMeals.map((meal, index) => {
                      const mealType = MEAL_TYPES[index];

                      return (
                        <div key={index} className="space-y-2">
                          <div className="mb-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              {index + 1}. {mealType?.name || 'Yemek'}
                            </label>
                          </div>

                          {/* Yemek Adı */}
                          <div className="flex items-center space-x-2">
                            <div className="flex-1">
                              <input
                                type="text"
                                value={meal}
                                onChange={(e) => handleMealChange(index, e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                placeholder={`${mealType?.name || 'Yemek'} adını yazın...`}
                              />
                            </div>
                            {meal && meal !== mealType?.name && (
                              <button
                                onClick={() => {
                                  handleMealChange(index, '');
                                  handleCostChange(index, 0);
                                }}
                                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition duration-200 flex-shrink-0"
                                title="Yemeği sil"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            )}
                          </div>

                          {/* Maliyet */}
                          <div className="flex-1">
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">₺</span>
                              <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={editingCosts[index] || ''}
                                onChange={(e) => handleCostChange(index, e.target.value)}
                                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                placeholder="Maliyet girin..."
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Maliyet Hesaplayıcı */}
                  <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-700 flex items-center">
                        <span className="mr-2">💰</span>
                        Maliyet Hesabı
                      </h4>
                    </div>

                    {/* Kişi Başı Maliyet */}
                    <div className="bg-white rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Kişi Başı Maliyet:</span>
                        <span className="text-lg font-bold text-blue-600">
                          ₺{editingCosts.reduce((total, cost) => total + cost, 0).toFixed(2)}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {editingMeals.map((meal, index) => {
                          const mealCost = editingCosts[index] || 0;
                          return meal && mealCost > 0 ? (
                            <div key={index} className="flex justify-between items-center text-xs">
                              <span className="text-gray-600 truncate flex-1 mr-2">
                                {meal}
                              </span>
                              <span className="text-blue-600 font-medium">
                                ₺{mealCost.toFixed(2)}
                              </span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </div>

                    {/* Toplam Günlük Maliyet */}
                    <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-3">
                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-700 mb-1">
                          Günlük Toplam Maliyet ({WORKER_COUNT.toLocaleString('tr-TR')} işçi)
                        </div>
                        <div className="text-xl font-bold text-purple-600">
                          ₺{(editingCosts.reduce((total, cost) => total + cost, 0) * WORKER_COUNT).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Aylık tahmini: ₺{(editingCosts.reduce((total, cost) => total + cost, 0) * WORKER_COUNT * 30).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <button
                      onClick={saveMeals}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 text-sm"
                    >
                      Kaydet
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 text-sm"
                    >
                      İptal
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-500">
                  <div className="mb-4">
                    <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-lg font-medium mb-2">Gün Seçin</p>
                  <p className="text-sm">Menüsünü düzenlemek istediğiniz günü takvimden seçin</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;