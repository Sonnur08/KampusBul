
import { useEffect, useState } from 'react';
import './App.css';
import { supabase } from './lib/supabase.js';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import AuthPage from './components/AuthPage.jsx';
import ProfilePage from './components/ProfilePage.jsx';

function App() {
  const [university, setUniversity] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const [items, setItems] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
const [currentUser, setCurrentUser] = useState(null);
const [loading, setLoading] = useState(true);
const [dataError, setDataError] = useState('');
const [showProfile, setShowProfile] = useState(false);
useEffect(() => {
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error('Oturum kontrol hatası:', error);
      return;
    }

    setCurrentUser(data.session?.user ?? null);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setCurrentUser(session?.user ?? null);
  });

  return () => {
    subscription.unsubscribe();
  };
}, []);
useEffect(() => {
  const fetchItems = async () => {
    try {
      const response = await fetch('http://localhost:3001/items');

      if (!response.ok) {
        throw new Error('İlanlar yüklenemedi.');
      }

      const data = await response.json();
      setItems(data);
    } catch (error) {
      setDataError('İlanlar yüklenirken bir sorun oluştu.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchItems();
}, []);

  const handleUniversity = () => {
    if (university) {
      setSelectedUniversity(university);
    }
  };
  
  const handleAddItem = async (newItem) => {
  try {
    const itemWithUniversity = {
  ...newItem,
  university: selectedUniversity,
  ownerEmail: currentUser?.email || null
};

    const response = await fetch('http://localhost:3001/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(itemWithUniversity)
    });

    if (!response.ok) {
      throw new Error('İlan kaydedilemedi.');
    }

    const savedItem = await response.json();

    setItems((previousItems) => [
      ...previousItems,
      savedItem
    ]);
  } catch (error) {
    console.error(error);
    alert('İlan kaydedilirken bir sorun oluştu.');
  }
};

  const handleDeleteItem = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:3001/items/${id}`,
      {
        method: 'DELETE'
      }
    );

    if (!response.ok) {
      throw new Error('İlan silinemedi.');
    }

    setItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  } catch (error) {
    console.error(error);
    alert('İlan silinirken bir sorun oluştu.');
  }
};
  const handleLogin = async ({ email, password }) => {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  setShowAuth(false);
};

const handleRegister = async ({
  name,
  surname,
  email,
  university,
  department,
  password,
}) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        surname,
        university,
        department,
      },
    },
  });

  if (error) {
    throw error;
  }

  if (data.session) {
  setShowAuth(false);
} else {
  alert(
    'Kaydın oluşturuldu! E-posta adresine gönderilen doğrulama bağlantısına tıklayarak hesabını etkinleştir.'
  );

  setShowAuth(false);
}
}
const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    alert('Çıkış yapılırken bir sorun oluştu.');
    return;
  }

  setShowAuth(false);
  setSelectedUniversity('');
  setUniversity('');
};

// PROFİL GÜNCELLEME
const handleUpdateProfile = async (profile) => {
  const { data, error } = await supabase.auth.updateUser({
    data: profile,
  });

  if (error) throw error;

  setCurrentUser(data.user);
};
// ÜNİVERSİTEYE AİT İLANLAR
  const universityItems = items.filter(
    (item) => item.university === selectedUniversity
  );
if (showProfile && currentUser) {
  return (
    <ProfilePage
      user={currentUser}
      items={items}
      onBack={() => setShowProfile(false)}
      onSave={handleUpdateProfile}
      onUpdateProfile={handleUpdateProfile}
      onDeleteItem={handleDeleteItem}
      onLogout={handleLogout}
    />
  );
}
  
if (showAuth) {
  return (
    <AuthPage
      onBack={() => setShowAuth(false)}
      onLogin={handleLogin}
      onRegister={handleRegister}
    />
  );
}

  return (
    <div className="kampus-app">
     

      {/* ÜST MENÜ */}
      <nav className="main-navbar">
        <div className="navbar-inner">
          <a href="#" className="brand">
            <span className="brand-icon">⌕</span>
            Kampüs<span>Bul</span>
          </a>

          <div className="nav-links">
            <a href="#anasayfa">Ana Sayfa</a>
            <a href="#kategoriler">Kategoriler</a>
            <a href="#nasil-calisir">Nasıl Çalışır?</a>
          </div>

          {currentUser ? (
  <div className="navbar-user-actions">
    <button
      className="nav-profile"
      onClick={() => setShowProfile(true)}
    >
      Profilim
    </button>

    <button className="nav-action" onClick={handleLogout}>
      Çıkış Yap
    </button>
  </div>
) : (
  <div className="nav-user-actions">
  <button
    className="nav-profile-button"
    onClick={() => setShowProfile(true)}
  >
    Profilim
  </button>

  <button
    className="nav-action"
    onClick={() => setShowAuth(true)}
  >
    Giriş Yap / Kayıt Ol →
  </button>
</div>
)}
        </div>
      </nav>

      {!selectedUniversity ? (
        <>
          {/* KARŞILAMA ALANI */}
          <section className="hero-section" id="anasayfa">
            <div className="hero-content">
              <div className="hero-label">
                <span className="status-dot"></span>
                Üniversite hayatı için yeni bir kolaylık
              </div>

              <h1>
                Kaybolan bir eşya,
                <br />
                <span>bulunmayı bekliyor.</span>
              </h1>

              <p className="hero-description">
                Kampüsünde kaybettiğin veya bulduğun eşyaları
                paylaş. Belki de birinin aradığı şey tam olarak
                senin bulduğundur.
              </p>

              <div className="hero-buttons">
                <a href="#universite-sec" className="primary-action">
                  Kampüsünü Keşfet <span>→</span>
                </a>
                <a href="#nasil-calisir" className="secondary-action">
                  Nasıl çalışır?
                </a>
              </div>

              <div className="hero-note">
                <span>✓</span> Üniversite odaklı
                <span>✓</span> Kolay ilan oluşturma
                <span>✓</span> Ücretsiz kullanım
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-circle"></div>

              <div className="floating-card card-top">
                <span className="floating-icon">🎒</span>
                <div>
                  <strong>Kayıp eşya</strong>
                  <small>Bir çanta aranıyor</small>
                </div>
              </div>

              <div className="main-illustration">
                <div className="illustration-symbol">⌕</div>
                <div className="illustration-text">
                  <strong>Aradığın burada olabilir.</strong>
                  <span>Kampüsünle yeniden buluş.</span>
                </div>
              </div>

              <div className="floating-card card-bottom">
                <span className="floating-icon">🔑</span>
                <div>
                  <strong>Bulunan eşya</strong>
                  <small>Bir anahtar bulundu</small>
                </div>
                <span className="success-mark">✓</span>
              </div>
            </div>
          </section>

          {/* ÜNİVERSİTE SEÇİMİ */}
          <section className="university-section" id="universite-sec">
            <div className="university-container">
              <div>
                <span className="section-eyebrow">İLK ADIM</span>
                <h2>Kendi kampüsünden başla.</h2>
                <p>
                  İlanları görüntülemek ve eşya paylaşmak için
                  üniversiteni seç.
                </p>
              </div>

              <div className="university-form">
                <label htmlFor="university">
                  Üniversiten
                </label>

                <select
                  id="university"
                  className="form-select"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                >
                  <option value="">Üniversite seçiniz</option>
                  <option value="Bartın Üniversitesi">Bartın Üniversitesi</option>
                  <option value="Ankara Üniversitesi">Ankara Üniversitesi</option>
                  <option value="Hacettepe Üniversitesi">Hacettepe Üniversitesi</option>
                  <option value="İstanbul Üniversitesi">İstanbul Üniversitesi</option>
                </select>

                <button
                  className="primary-action university-button"
                  onClick={handleUniversity}
                  disabled={!university}
                >
                  Kampüse Gir <span>→</span>
                </button>
              </div>
            </div>
          </section>

          {/* KATEGORİLER */}
          <section className="category-section" id="kategoriler">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">KEŞFET</span>
                <h2>Nasıl yardımcı olabiliriz?</h2>
                <p>İhtiyacına uygun kategoriyi seç.</p>
              </div>
            </div>

            <div className="category-grid">
              <a href="#universite-sec" className="category-card">
                <div className="category-icon lost-icon">⌕</div>
                <h3>Bir şey mi kaybettin?</h3>
                <p>Kaybettiğin eşyayı tarif et ve ilan oluştur.</p>
                <span>İlan oluştur →</span>
              </a>

              <a href="#universite-sec" className="category-card">
                <div className="category-icon found-icon">✓</div>
                <h3>Bir eşya mı buldun?</h3>
                <p>Bulduğun eşyayı paylaş, sahibine ulaşmasına yardımcı ol.</p>
                <span>Eşya paylaş →</span>
              </a>

              <a href="#universite-sec" className="category-card">
                <div className="category-icon search-icon">⌕</div>
                <h3>Bir eşyayı mı arıyorsun?</h3>
                <p>Kampüsündeki ilanları inceleyerek aradığını bul.</p>
                <span>İlanları incele →</span>
              </a>
            </div>
          </section>

          {/* NASIL ÇALIŞIR */}
          <section className="how-section" id="nasil-calisir">
            <div className="how-heading">
              <span className="section-eyebrow">ÜÇ BASİT ADIM</span>
              <h2>Bulmak artık daha kolay.</h2>
              <p>KampüsBul ile kayıp eşyalar için uzun uzun aramana gerek yok.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-number">01</span>
                <h3>Üniversiteni seç</h3>
                <p>Kendi üniversitenin ilan alanına giriş yap.</p>
              </div>

              <div className="step-card">
                <span className="step-number">02</span>
                <h3>İlanları incele</h3>
                <p>Aradığın eşyayı bulmak için ilanlara göz at.</p>
              </div>

              <div className="step-card">
                <span className="step-number">03</span>
                <h3>İlan oluştur</h3>
                <p>Kayıp veya bulunan eşyanı fotoğrafıyla paylaş.</p>
              </div>
            </div>
          </section>
        </>
      ) : (
        
<main className="campus-page">

  <section className="campus-welcome">
    <div className="campus-welcome-content">
      <span className="campus-eyebrow">
        KAMPÜSÜNDE NELER OLUYOR?
      </span>

      <h1>
        Merhaba, kampüs! <span>👋</span>
      </h1>

      <p>
        {selectedUniversity} için kayıp ve bulunan eşya platformuna hoş geldin.
      </p>

      <div className="campus-info">
        <span className="campus-info-dot"></span>
        {selectedUniversity}
      </div>
    </div>

    <button
      className="campus-change-button"
      onClick={() => {
        setSelectedUniversity('');
        setUniversity('');
      }}
    >
      ← Üniversite değiştir
    </button>
  </section>

  <section className="campus-stats">
    <div className="campus-stat-card">
      <span className="campus-stat-icon">📋</span>
      <div>
        <strong>{universityItems.length}</strong>
        <span>Toplam ilan</span>
      </div>
    </div>

    <div className="campus-stat-card">
      <span className="campus-stat-icon">🔎</span>
      <div>
        <strong>
          {universityItems.filter(item => item.type === 'Kayıp').length}
        </strong>
        <span>Kayıp eşya</span>
      </div>
    </div>

    <div className="campus-stat-card">
      <span className="campus-stat-icon">✓</span>
      <div>
        <strong>
          {universityItems.filter(item => item.type === 'Bulunan').length}
        </strong>
        <span>Bulunan eşya</span>
      </div>
    </div>
  </section>

  <section className="campus-workspace">
    <div className="campus-form-column">
      <ItemForm onAddItem={handleAddItem} />
    </div>

    <div className="campus-list-column">
      {loading ? (
        <div className="campus-message">
          İlanlar yükleniyor...
        </div>
      ) : dataError ? (
        <div className="campus-message error">
          {dataError}
        </div>
      ) : (
        <ItemList
          items={universityItems}
          onDelete={handleDeleteItem}
        />
      )}
    </div>
  </section>

</main>
      )}

      {/* ALT MENÜ */}
      <footer className="site-footer">
        <div className="footer-content">
          <div>
            <a href="#" className="footer-brand">
              KampüsBul
            </a>
            <p>
              Kaybolan eşyaların kampüsteki buluşma noktası.
            </p>
          </div>

          <div className="footer-right">
            Üniversite hayatını biraz daha kolaylaştırmak için.
            <span>© 2026 KampüsBul</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
