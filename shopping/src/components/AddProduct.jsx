import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";

export default function AddProductForm() {
  const { register, handleSubmit } = useForm();

  const submitForm = (data) => {
    console.log(data);
    axios.post("http://127.0.0.1:4300/addproducts", data);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3"></div>
        <div
          className="col-md-6 mt-5 rounded-3 p-4"
          style={{
            boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
            backgroundColor: "#f8f9fa",
          }}
        >
          <h2 className="text-center mb-4 text-primary fw-bold">ADD PRODUCT</h2>

          <form onSubmit={handleSubmit(submitForm)}>
            <div className="form-group mb-3">
              <label className="form-label fw-semibold">Product Name</label>
              <input
                type="text"
                className="form-control"
                {...register("productName")}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-semibold">
                Product Description
              </label>
              <textarea
                rows="3"
                className="form-control"
                {...register("productDescription")}
                placeholder="Enter product description"
                required
              ></textarea>
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-semibold">Product Price</label>
              <input
                type="number"
                className="form-control"
                {...register("productPrice")}
                placeholder="Enter product price"
                required
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-semibold">Product Category</label>
              <select
                className="form-select"
                {...register("productCategory")}
                required
              >
                <option value="">Select Category</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="accessories">Accessories</option>
                <option value="home">Home & Kitchen</option>
              </select>
            </div>

            <div className="form-group mb-4">
              <label className="form-label fw-semibold">
                Product Image URL
              </label>
              <input
                type="url"
                className="form-control"
                {...register("productImage")}
                placeholder="Enter image URL"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary form-control">
              Add Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
