import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo ve Şirket Bilgisi */}
          <div className="flex items-center space-x-3 mb-2 md:mb-0">
            <img
              src="/gurteks-logo.png"
              alt="Gürteks Logo"
              className="w-8 h-8 object-contain"
            />
            <div>
              <h3 className="text-lg font-bold text-white">GÜRTEKS</h3>
              <p className="text-xs text-gray-300">Yemek Programı</p>
            </div>
          </div>

          {/* Telif Hakkı */}
          <p className="text-gray-400 text-xs text-center">
            © {currentYear} Gürteks İplik. Tüm hakları saklıdır.
          </p>

          {/* İletişim */}
          <div className="text-xs text-gray-300 text-center md:text-right">
            <p>info@gurteks.com</p>
            <p>www.gurteks.com.tr</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;