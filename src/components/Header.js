import React, { useState } from 'react';
import Login from './Login';

function Header({ isLoggedIn, setIsLoggedIn }) {
  const [showLogin, setShowLogin] = useState(false);

  const handleLogin = (success) => {
    if (success) {
      setShowLogin(false);
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Sol taraf - Logo ve başlık */}
            <div className="flex items-center space-x-6">
              {/* Logo */}
              <div className="flex-shrink-0">
                <img
                  src="/gurteks-logo.png"
                  alt="Gürteks Logo"
                  className="w-21 h-16 object-contain"
                />
              </div>
              {/* Navigasyon Linkleri */}
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => {
                    const weeklySection = document.getElementById('weekly-program');
                    weeklySection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-lg text-yellow-500 font-bold hover:text-yellow-600 transition duration-200"
                >
                  Haftalık Yemek Programı
                </button>
                <span className="text-gray-300">|</span>
                <button
                  onClick={() => {
                    const monthlySection = document.getElementById('monthly-program');
                    monthlySection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-lg text-yellow-500 font-bold hover:text-yellow-600 transition duration-200"
                >
                  Aylık Yemek Programı
                </button>
              </div>
            </div>

            {/* Sağ taraf - Giriş/Çıkış butonu */}
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-green-600 font-medium">
                    Admin olarak giriş yapıldı
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                  >
                    Çıkış Yap
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                >
                  Giriş Yap
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <Login
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      )}
    </>
  );
}

export default Header;