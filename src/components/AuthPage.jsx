import { useState } from 'react';

function AuthPage({ onBack, onLogin, onRegister }) {
  const [mode, setMode] = useState('login');

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState('');
  const [department, setDepartment] = useState('');
  const [password, setPassword] = useState('');
  const [passwordAgain, setPasswordAgain] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (password !== passwordAgain) {
        setError('Şifreler birbiriyle eşleşmiyor.');
        return;
      }

      if (password.length < 8) {
        setError('Şifren en az 8 karakter olmalı.');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'login') {
        await onLogin({ email, password });
      } else {
        await onRegister({
          name,
          surname,
          email,
          university,
          department,
          password
        });
      }
    } catch (err) {
      setError(err.message || 'Bir sorun oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        <button className="auth-back" onClick={onBack}>
          ← Ana sayfaya dön
        </button>

        <div className="auth-brand">
          <span className="auth-brand-icon">⌕</span>
          Kampüs<span>Bul</span>
        </div>

        <div className="auth-header">
          <span className="auth-eyebrow">KAMPÜSÜNÜN BULUŞMA NOKTASI</span>

          <h1>
            {mode === 'login'
              ? 'Tekrar hoş geldin!'
              : 'Aramıza hoş geldin!'}
          </h1>

          <p>
            {mode === 'login'
              ? 'Hesabına giriş yap ve kampüsündeki ilanları keşfet.'
              : 'Hemen hesabını oluştur, kampüsüne katıl.'}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Giriş Yap
          </button>

          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            Kayıt Ol
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {mode === 'register' && (
            <>
              <div className="auth-input-row">
                <div className="auth-field">
                  <label>Adın</label>
                  <input
                    type="text"
                    placeholder="Adın"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label>Soyadın</label>
                  <input
                    type="text"
                    placeholder="Soyadın"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>Üniversiten</label>
                <input
                  type="text"
                  placeholder="Üniversitenin adı"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label>Bölümün</label>
                <input
                  type="text"
                  placeholder="Örn. Yönetim Bilişim Sistemleri"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="auth-field">
            <label>E-posta adresi</label>
            <input
              type="email"
              placeholder="ornek@universite.edu.tr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Şifre</label>
            <input
              type="password"
              placeholder="Şifreni gir"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {mode === 'register' && (
            <div className="auth-field">
              <label>Şifre tekrar</label>
              <input
                type="password"
                placeholder="Şifreni tekrar gir"
                value={passwordAgain}
                onChange={(e) => setPasswordAgain(e.target.value)}
                required
              />
            </div>
          )}

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Lütfen bekle...'
              : mode === 'login'
                ? 'Giriş Yap →'
                : 'Hesabımı Oluştur →'}
          </button>

        </form>

        <div className="auth-footer">
          <span>⌕</span>
          Kampüsünde kaybolanların yeniden buluştuğu yer.
        </div>

      </div>

    </div>
  );
}

export default AuthPage;