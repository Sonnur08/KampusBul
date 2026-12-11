function ItemCard({ item, onDelete }) {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">

      {item.image && (
        <div className="item-image-wrapper">
          <img
            src={item.image}
            alt={item.name}
            className="item-card-image"
          />
        </div>
      )}

      <div className="card-body p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">
          <span
            className={`badge rounded-pill px-3 py-2 ${
              item.type === "Kayıp"
                ? "bg-danger-subtle text-danger"
                : "bg-success-subtle text-success"
            }`}
          >
            {item.type === "Kayıp" ? "Kayıp eşya" : "Bulunan eşya"}
          </span>

          <small className="text-secondary">
            {item.date}
          </small>
        </div>

        <h5 className="fw-bold mb-3">
          {item.name}
        </h5>

        <div className="item-details">
          <p>
            <span>📂</span> {item.category}
          </p>

          <p>
            <span>🎨</span> {item.color}
          </p>

          <p>
            <span>📍</span> {item.location}
          </p>
        </div>

        <p className="text-secondary small mt-3">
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