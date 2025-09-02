# Veritabanı Entegrasyonu - Tasarım Dökümanı

## Genel Bakış

Bu tasarım, mevcut React tabanlı yemek menüsü uygulamasına Firebase Firestore veritabanı entegrasyonu ekleyerek gerçek zamanlı, çok kullanıcılı bir sistem oluşturmayı amaçlamaktadır.

## Mimari

### Teknoloji Seçimi
- **Veritabanı:** Firebase Firestore (NoSQL, gerçek zamanlı, kolay entegrasyon)
- **Kimlik Doğrulama:** Firebase Authentication
- **Hosting:** Firebase Hosting (isteğe bağlı)
- **State Yönetimi:** React Context API + Firebase hooks

### Sistem Mimarisi

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Firebase      │    │   Firestore     │
│                 │    │   SDK           │    │   Database      │
│  ┌───────────┐  │    │                 │    │                 │
│  │ Admin     │  │◄──►│  Authentication │◄──►│  /menus         │
│  │ Panel     │  │    │                 │    │  /users         │
│  └───────────┘  │    │  Real-time      │    │  /settings      │
│  ┌───────────┐  │    │  Listeners      │    │                 │
│  │ Menu      │  │    │                 │    │                 │
│  │ Display   │  │    │                 │    │                 │
│  └───────────┘  │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Bileşenler ve Arayüzler

### 1. Firebase Konfigürasyonu
```javascript
// firebase.js
const firebaseConfig = {
  // Firebase proje ayarları
};

export const db = getFirestore(app);
export const auth = getAuth(app);
```

### 2. Veri Modeli

#### Menü Dökümanı Yapısı
```javascript
// /menus/{date} dökümanı
{
  date: "2024-01-15",           // YYYY-MM-DD formatı
  dayName: "Pazartesi",         // Türkçe gün adı
  meals: [                      // Yemek listesi
    "Mercimek Çorbası",
    "Tavuk Şiş",
    "Pilav",
    "Salata"
  ],
  createdAt: timestamp,         // Oluşturulma zamanı
  updatedAt: timestamp,         // Son güncelleme zamanı
  updatedBy: "admin@email.com", // Güncelleyen kullanıcı
  version: 1                    // Versiyon numarası
}
```

#### Kullanıcı Dökümanı Yapısı
```javascript
// /users/{uid} dökümanı
{
  email: "admin@company.com",
  role: "admin",               // "admin" veya "viewer"
  displayName: "Admin User",
  createdAt: timestamp,
  lastLogin: timestamp
}
```

### 3. Custom Hooks

#### useMenuData Hook
```javascript
const useMenuData = () => {
  const [menus, setMenus] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Gerçek zamanlı menü dinleyicisi
  // CRUD operasyonları
  // Hata yönetimi
  
  return { menus, loading, error, updateMenu, deleteMenu };
};
```

#### useAuth Hook
```javascript
const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Kimlik doğrulama durumu
  // Giriş/çıkış fonksiyonları
  
  return { user, loading, signIn, signOut, isAdmin };
};
```

### 4. Context Providers

#### MenuContext
```javascript
const MenuContext = createContext();

export const MenuProvider = ({ children }) => {
  const menuData = useMenuData();
  return (
    <MenuContext.Provider value={menuData}>
      {children}
    </MenuContext.Provider>
  );
};
```

#### AuthContext
```javascript
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const authData = useAuth();
  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};
```

## Veri Modelleri

### Firestore Koleksiyonları

1. **menus** - Ana menü verileri
   - Döküman ID: YYYY-MM-DD formatında tarih
   - Alt koleksiyon: versions (geçmiş versiyonlar için)

2. **users** - Kullanıcı bilgileri
   - Döküman ID: Firebase Auth UID
   - Admin yetkisi kontrolü

3. **settings** - Sistem ayarları
   - Genel uygulama ayarları
   - Varsayılan menü şablonları

### Veri Akışı

1. **Okuma İşlemi:**
   ```
   Component → useMenuData → Firestore → Real-time Update → State Update → Re-render
   ```

2. **Yazma İşlemi:**
   ```
   Admin Action → Validation → Firestore Write → Real-time Broadcast → All Clients Update
   ```

## Hata Yönetimi

### Hata Türleri ve Çözümleri

1. **Bağlantı Hataları**
   - Offline durumu algılama
   - Cached data kullanımı
   - Otomatik yeniden bağlanma

2. **Yetki Hataları**
   - Kullanıcı rolü kontrolü
   - Güvenli admin paneli erişimi
   - Hata mesajları

3. **Veri Hataları**
   - Veri validasyonu
   - Rollback mekanizması
   - Conflict resolution

### Error Boundary Implementasyonu
```javascript
class MenuErrorBoundary extends React.Component {
  // Hata yakalama ve fallback UI
}
```

## Test Stratejisi

### Unit Testler
- Custom hooks testleri
- Utility fonksiyonları testleri
- Veri validasyon testleri

### Integration Testler
- Firebase bağlantı testleri
- CRUD operasyon testleri
- Real-time update testleri

### E2E Testler
- Admin paneli workflow testleri
- Kullanıcı deneyimi testleri
- Cross-browser testleri

## Güvenlik Önlemleri

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Menü okuma - herkese açık
    match /menus/{document} {
      allow read: if true;
      allow write: if isAdmin();
    }
    
    // Kullanıcı verileri - sadece kendi verisi
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    function isAdmin() {
      return request.auth != null && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### Veri Validasyonu
- Client-side validasyon
- Server-side validasyon (Cloud Functions)
- Input sanitization

## Performans Optimizasyonları

### Veri Yükleme
- Lazy loading
- Pagination (büyük veri setleri için)
- Caching stratejileri

### Real-time Updates
- Selective listening (sadece gerekli dökümanlar)
- Debouncing (çok sık güncellemeleri önleme)
- Connection pooling

### Bundle Optimizasyonu
- Firebase SDK tree-shaking
- Code splitting
- Lazy component loading

## Deployment Stratejisi

### Geliştirme Ortamı
- Firebase Emulator Suite kullanımı
- Local development setup
- Test verileri

### Production Ortamı
- Firebase project setup
- Environment variables
- CI/CD pipeline

### Monitoring
- Firebase Analytics
- Performance monitoring
- Error tracking (Sentry entegrasyonu)

## Maliyet Analizi

### Firebase Pricing
- Firestore okuma/yazma maliyetleri
- Authentication kullanım maliyetleri
- Hosting maliyetleri
- Bandwidth kullanımı

### Optimizasyon Önerileri
- Efficient query patterns
- Minimal data transfer
- Caching strategies