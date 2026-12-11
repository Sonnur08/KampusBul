import { useState } from 'react';

function ProfilePage({
  user,
  items = [],
  onBack,
  onLogout,
  onUpdateProfile,
  onSave,
  onDeleteItem
}) {const myItems = items.filter(
  (item) => user?.email && item.ownerEmail === user.email
);

const lostItems = myItems.filter(
  (item) => item.type === 'Kayıp'
);

const foundItems = myItems.filter(
  (item) => item.type === 'Bulunan'
);
  const [name, setName] = useState(user?.name || '');
  const [surname, setSurname] = useState(user?.surname || '');
  const [email, setEmail] = useState(user?.email || '');
  const [university, setUniversity] = useState(
    user?.university || ''
  );
  const [department, setDepartment] = useState(
    user?.department || ''
  );

  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !surname.trim()) {
      setMessage('Ad ve soyad alanları boş bırakılamaz.');
      return;
    }

    if (onUpdateProfile) {
      onUpdateProfile({
        name,
        surname,
        email,
        university,
        department
      });
    }

    setMessage('Değişikliklerin kaydedilmek üzere hazır!');
  };

  const initials = `${name.charAt(0)}${surname.charAt(0)}`.toUpperCase();

  return (
    <main className="profile-page">
      <div className="profile-container">

        <button className="profile-back" onClick={onBack}>
          ← Kampüse dön
        </button>

        <div className="profile-heading">
          <span className="profile-eyebrow">HESAP YÖNETİMİ</span>
          <h1>Profilim</h1>
          <p>Kişisel bilgilerini buradan düzenleyebilirsin.</p>
        </div>

        <section className="profile-card">

          <div className="profile-user-summary">
            <div className="profile-avatar">
              {initials || 'KB'}
            </div>

            <div>
              <h2>{name || 'KampüsBul Kullanıcısı'} {surname}</h2>
              <p>{email || 'E-posta adresin'}</p>
              <span className="profile-member-label">
                KampüsBul üyesi
              </span>
            </div>
          </div>

          <div className="profile-divider"></div>

          <form className="profile-form" onSubmit={handleSubmit}>
            <div className="profile-section-title">
              <h3>Kişisel bilgiler</h3>
              <p>Bilgilerini güncel tut.</p>
            </div>

            <div className="profile-input-grid">
              <div className="profile-field">
                <label>Ad</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adın"
                />
              </div>

              <div className="profile-field">
                <label>Soyad</label>
                <input
                  type="text"
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  placeholder="Soyadın"
                />
              </div>

              <div className="profile-field profile-full">
                <label>E-posta adresi</label>
                <input
                  type="email"
                  value={email}
                  disabled
                />
                <small>E-posta adresi daha sonra hesap ayarlarından yönetilecek.</small>
              </div>

              <div className="profile-field">
                <label>Üniversite</label>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="Üniversiten"
                />
              </div>

              <div className="profile-field">
                <label>Bölüm</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Bölümün"
                />
              </div>
            </div>

            {message && (
              <div className="profile-message">
                {message}
              </div>
            )}

            <div className="profile-actions">
              <button type="submit" className="profile-save-button">
                Değişiklikleri kaydet
              </button>
            </div>
          </form>
        </section>
        <section className="profile-listings">
  <div className="profile-listings-heading">
    <div>
      <span className="profile-eyebrow">İLAN YÖNETİMİ</span>
      <h2>İlanlarım</h2>
    </div>
    <span>{myItems.length} ilan</span>
  </div>

  <div className="profile-stats">
    <div className="profile-stat">
      <strong>{myItems.length}</strong>
      <span>Toplam ilan</span>
    </div>

    <div className="profile-stat">
      <strong>{lostItems.length}</strong>
      <span>Kayıp ilanlarım</span>
    </div>

    <div className="profile-stat">
      <strong>{foundItems.length}</strong>
      <span>Bulunan ilanlarım</span>
    </div>
  </div>

  {myItems.length === 0 ? (
    <div className="profile-no-listings">
      <h3>Henüz ilan paylaşmadın.</h3>
      <p>Oluşturduğun ilanlar burada görünecek.</p>
    </div>
  ) : (
    <div className="profile-item-grid">
      {myItems.map((item) => (
        <article className="profile-item-card" key={item.id}>
          {item.image && (
            <img src={item.image} alt={item.name} />
          )}

          <div className="profile-item-content">
            <span>{item.type}</span>
            <h3>{item.name}</h3>
            <p>📍 {item.location}</p>
            <small>{item.date}</small>

            <button
              type="button"
              onClick={() => onDeleteItem(item.id)}
              className="profile-item-delete"
            >
              İlanı sil
            </button>
          </div>
        </article>
      ))}
    </div>
  )}
</section>

        <section className="profile-danger-card">
          <div>
            <h3>Oturum işlemleri</h3>
            <p>Hesabından güvenli şekilde çıkış yapabilirsin.</p>
          </div>

          <button
            className="profile-logout-button"
            onClick={onLogout}
          >
            Çıkış yap
          </button>
        </section>

        <p className="profile-footer-note">
          KampüsBul · Kampüs hayatını kolaylaştırmak için.
        </p>

      </div>
    </main>
  );
}

export default ProfilePage;