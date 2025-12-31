import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addOrUpdateProduct = () => {
    if (editingId) {
      // EDIT
      fetch(`http://localhost:5000/api/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      }).then(() => {
        setEditingId(null);
        setName("");
        fetchProducts();
      });
    } else {
      // ADD
      fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: 100,
          category: "General",
          status: "Active"
        })
      }).then(() => {
        setName("");
        fetchProducts();
      });
    }
  };

  const deleteProduct = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE"
    }).then(fetchProducts);
  };

  const editProduct = (product) => {
    setName(product.name);
    setEditingId(product._id);
  };

  return (
    <div>
      <h2>Product Management</h2>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Product name"
      />
      <button onClick={addOrUpdateProduct}>
        {editingId ? "Update" : "Add"}
      </button>

      <ProductList
        products={products}
        onDelete={deleteProduct}
        onEdit={editProduct}
      />
    </div>
  );
}

export default App;
