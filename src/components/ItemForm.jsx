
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Lütfen bir fotoğraf dosyası seç.');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Fotoğraf boyutu en fazla 2 MB olabilir.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
      setError('');
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      setError('Lütfen eşyanın fotoğrafını yükle.');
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

    setName('');
    setCategory('');
    setColor('');
    setLocation('');
    setDescription('');
    setImage('');
    setError('');

    e.target.reset();
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 p-4">

      <h3 className="fw-bold mb-3">İlan Oluştur</h3>

      <form onSubmit={handleSubmit}>

        <label className="form-label">İlan Türü</label>
        <select
          className="form-select mb-3"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Kayıp">Eşyamı Kaybettim</option>
          <option value="Bulundu">Eşya Buldum</option>
        </select>

        <label className="form-label">Eşya Adı</label>
        <input
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Örn: Siyah kulaklık"
          required
        />

        <label className="form-label">Kategori</label>
        <select
          className="form-select mb-3"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Kategori seçiniz</option>
          <option value="Elektronik">Elektronik</option>
          <option value="Kırtasiye">Kırtasiye</option>
          <option value="Çanta">Çanta</option>
          <option value="Giyim">Giyim</option>
          <option value="Diğer">Diğer</option>
        </select>

        <label className="form-label">Renk</label>
        <input
          className="form-control mb-3"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          placeholder="Örn: Siyah"
          required
        />

        <label className="form-label">Konum</label>
        <input
          className="form-control mb-3"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Örn: Kütüphane"
          required
        />

        <label className="form-label">Açıklama</label>
        <textarea
          className="form-control mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Eşya hakkında detaylar..."
          rows="3"
        />

        <label className="form-label fw-semibold">
          Eşyanın Fotoğrafı
        </label>

        <input
          type="file"
          className="form-control mb-2"
          accept="image/*"
          onChange={handleImageChange}
        />

        <small className="text-secondary">
          JPG, PNG veya diğer görsel formatları. En fazla 2 MB.
        </small>

        {image && (
          <div className="mt-3">
            <img
              src={image}
              alt="Eşya ön izlemesi"
              className="img-fluid rounded-3"
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'contain',
                backgroundColor: '#F7F6F2'
              }}
            />

            <button
              type="button"
              className="btn btn-sm btn-outline-danger mt-2"
              onClick={() => setImage('')}
            >
              Fotoğrafı Kaldır
            </button>
          </div>
        )}

        {error && (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100 mt-3">
          İlanı Yayınla
        </button>

      </form>
    </div>
  );
}

export default ItemForm;
