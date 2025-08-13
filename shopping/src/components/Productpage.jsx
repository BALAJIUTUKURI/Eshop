import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [showModal, setShowModal] = useState(false);

  // Load products from API
  const loadData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:4300/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Open modal for editing
  const openEditModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  // Handle input change in modal
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedProduct((prev) => ({ ...prev, [name]: value }));
  };

  const saveChanges = async () => {
    try {
      // Use _id for the API request
      await axios.put(
        `http://127.0.0.1:4300/product/${selectedProduct._id}`,
        selectedProduct
      );
      setShowModal(false);
      loadData();
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:4300/product/${id}`);
      loadData();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Product List</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price (₹)</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.productName}</td>
              <td>{p.productDescription}</td>
              <td>
                {Number(p.productPrice).toLocaleString("en-IN", {
                  style: "currency",
                  currency: "INR",
                })}
              </td>
              <td>{p.productCategory}</td>
              <td>
                <img
                  src={p.productImage}
                  alt={p.productName}
                  width="150"
                  height="100"
                />
              </td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => openEditModal(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteProduct(p._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div
          className="modal show fade"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Product</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  name="productName"
                  value={selectedProduct.productName || ""}
                  onChange={handleChange}
                  placeholder="Product Name"
                  className="form-control mb-2"
                />
                <input
                  type="text"
                  name="productDescription"
                  value={selectedProduct.productDescription || ""}
                  onChange={handleChange}
                  placeholder="Product Description"
                  className="form-control mb-2"
                />
                <input
                  type="number"
                  name="productPrice"
                  value={selectedProduct.productPrice || ""}
                  onChange={handleChange}
                  placeholder="Product Price"
                  className="form-control mb-2"
                />
                <input
                  type="text"
                  name="productCategory"
                  value={selectedProduct.productCategory || ""}
                  onChange={handleChange}
                  placeholder="Product Category"
                  className="form-control mb-2"
                />
                <input
                  type="text"
                  name="productImage"
                  value={selectedProduct.productImage || ""}
                  onChange={handleChange}
                  placeholder="Product Image URL"
                  className="form-control mb-2"
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={saveChanges}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
