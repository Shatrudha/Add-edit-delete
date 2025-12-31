function ProductList({ products, onDelete, onEdit }) {
  return (
    <ul>
      {products.map(p => (
        <li key={p._id}>
          {p.name} - ₹{p.price}

          <button onClick={() => onEdit(p)}>Edit</button>
          <button onClick={() => onDelete(p._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
