import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProductDetails() {
  const [p, setProduct] = useState({});
  const { id } = useParams();

  useEffect(() => {
    async function LoadData() {
      try {
        const response = await axios.get(
          `http://127.0.0.1:4300/productDetails/${id}`
        );
        setProduct(response.data[0]);
        console.log(response.data[0]);
      } catch (e) {
        console.log(e);
      }
    }
    LoadData();
  }, [id]);

  return (
    <div className="container-fluid d-flex justify-content-center">
      <div
        className="row mt-5"
        style={{
          boxShadow: "2px 2px 2px 2px grey",
          width: "900px",
          height: "250px",
        }}
      >
        <div className="col-md-4">
          <img
            src={p.productImage || ""}
            alt={p.productName}
            className="img-fluid"
          />
        </div>
        <div className="col-md-6 mt-4 ms-3">
          <h3>{p.productName}</h3>

          <p>{p.productCategory}</p>
          <p>{p.productDescription}</p>
          <p>
            Price:&nbsp;
            <span className="badge bg-primary">{p.productPrice}</span>
          </p>
          <button className="btn btn-primary me-2">Add to Cart</button>
          <button className="btn btn-secondary">Buy Now</button>
        </div>
      </div>
    </div>
  );
}
