
import ItemCard from './ItemCard';

function ItemList({ items, onDelete }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Son İlanlar</h3>

        <span className="badge bg-primary rounded-pill">
          {items.length} İlan
        </span>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-4 p-5 text-center shadow-sm">
          <div className="display-3 mb-3">🔎</div>
          <h5>Henüz ilan bulunmuyor.</h5>
          <p className="text-secondary mb-0">
            İlk ilanı sen oluşturabilirsin!
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {items.map((item) => (
            <div className="col-md-6 col-xl-4" key={item.id}>
              <ItemCard
                item={item}
                onDelete={onDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;
