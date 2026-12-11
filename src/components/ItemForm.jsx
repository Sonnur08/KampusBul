import { useState } from 'react';

function ItemForm({ onAddItem }) {
  const [type, setType] = useState('Kayıp');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Lütfen geçerli bir fotoğraf seç.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Fotoğraf boyutu 2 MB sınırını aşamaz.');
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
      setFileName(file.name);
      setError('');
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !category || !color || !location || !description) {
      setError('Lütfen tüm alanları doldur.');
      return;
    }

    if (!image) {
      setError('Lütfen eşyanın fotoğrafını ekle.');
      return;
    }

    const newItem = {
      id: Date.now(),
      type,
      name,
      category,
      color,
      location,
      description,
      image,
      date: new Date().toLocaleDateString('tr-TR')
    };

    onAddItem(newItem);

    setType('Kayıp');
    setName('');
    setCategory('');
    setColor('');
    setLocation('');
    setDescription('');
    setImage('');
    setFileName('');
    setError('');

    e.target.reset();
  };

  return (
    <div className="item-form-card">

      <div className="item-form-heading">
        <span className="item-form-eyebrow">KAMPÜSÜNE KATKI SAĞLA</span>
        <h2>İlan oluştur</h2>
        <p>Kaybettiğin veya bulduğun eşyayı kampüsünle paylaş.</p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="item-type-selection">
          <button
            type="button"
            className={type === 'Kayıp' ? 'type-option active lost' : 'type-option'}
            onClick={() => setType('Kayıp')}
          >
            <span>⌕</span>
            Kayıp eşya
          </button>

          <button
            type="button"
            className={type === 'Bulunan' ? 'type-option active found' : 'type-option'}
            onClick={() => setType('Bulunan')}
          >
            <span>✓</span>
            Bulunan eşya
          </button>
        </div>

        <div className="item-form-field">
          <label>Eşyanın adı</label>
          <input
            type="text"
            className="form-control"
            placeholder="Örn. Siyah sırt çantası"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="item-form-field">
          <label>Kategori</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Kategori seç</option>
            <option value="Elektronik">Elektronik</option>
            <option value="Çanta">Çanta</option>
            <option value="Kırtasiye">Kırtasiye</option>
            <option value="Giyim">Giyim</option>
            <option value="Aksesuar">Aksesuar</option>
            <option value="Anahtar">Anahtar</option>
            <option value="Diğer">Diğer</option>
          </select>
        </div>

        <div className="item-form-row">

          <div className="item-form-field">
            <label>Rengi</label>
            <input
              type="text"
              className="form-control"
              placeholder="Örn. Siyah"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>

          <div className="item-form-field">
            <label>Bulunduğu / Kaybolduğu yer</label>
            <input
              type="text"
              className="form-control"
              placeholder="Örn. Kütüphane"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

        </div>

        <div className="item-form-field">
          <label>Açıklama</label>
          <textarea
            className="form-control"
            rows="3"
            placeholder="Eşya hakkında biraz daha bilgi ver..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="item-form-field">
          <label>Fotoğraf ekle</label>

          <label className="image-upload-area">
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />

            {image ? (
              <div className="image-preview">
                <img src={image} alt="Eşya önizlemesi" />
                <span>{fileName}</span>
                <small>Değiştirmek için tıkla</small>
              </div>
            ) : (
              <div className="image-upload-content">
                <span className="upload-icon">＋</span>
                <strong>Fotoğrafını buraya ekle</strong>
                <small>JPG veya PNG · En fazla 2 MB</small>
              </div>
            )}
          </label>
        </div>

        {error && (
          <div className="item-form-error">
            {error}
          </div>
        )}

        <button type="submit" className="item-submit-button">
          İlanı paylaş <span>→</span>
        </button>

        <p className="item-form-note">
          Paylaşım yapmadan önce verdiğin bilgileri kontrol et.
        </p>

      </form>
    </div>
  );
}

export default ItemForm;