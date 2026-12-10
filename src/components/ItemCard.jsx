
function ItemCard({ item, onDelete }) {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100">

      <div className="card-body p-4">

        <div className="d-flex justify-content-between mb-3">
          <span className={`badge ${
            item.type === 'Kayıp'
              ? 'bg-danger-subtle text-danger'
              : 'bg-success-subtle text-success'
          }`}>
            {item.type}
          </span>

          <span className="text-secondary small">
            {item.date}
          </span>
        </div>
           {item.image && (
            <img
              src={item.image}
              alt={item.name}
              className="img-fluid rounded-3 mb-3"
              style={{
                width: '100%',
                  height: '180px',
                  objectFit: 'cover'
              }}/>
)}
        <h5 className="fw-bold">{item.name}</h5>

        <p className="text-secondary mb-2">
          Kategori: {item.category}
        </p>

        <p className="text-secondary mb-2">
          Renk: {item.color}
        </p>

        <p className="text-secondary mb-2">
          <i className="bi bi-geo-alt"></i> {item.location}
        </p>

        <p className="text-secondary small">
          {item.description}
        </p>

        <button
          className="btn btn-outline-danger btn-sm mt-2"
          onClick={() => onDelete(item.id)}
        >
          İlanı Sil
        </button>

      </div>
    </div>
  );
}

export default ItemCard;
