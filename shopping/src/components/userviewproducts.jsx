import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
export default function UserView() {
  const [products, setProducts] = useState([{}]);
  function LoadData() {
    axios.get("http://127.0.0.1:4300/products").then((response) => {
      setProducts(response.data), console.log(response.data);
    });
  }
  useEffect(() => {
    LoadData();
  }, []);
  return (
    <div className="container-fluid">
      <div className="row">
        {products.map((item) => (
          <div className="col-md-4 mt-2" key={item._id}>
            <Link
              to={`/productDetails/${item._id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="card">
                <div className="card-header d-flex justify-content-center">
                  <img
                    src={item.productImage}
                    alt=""
                    className="card-image-top img-fluid mx-auto"
                    style={{ width: "auto", height: "250px" }}
                  />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{item.productName}</h3>
                  <p className="card-text">{item.productDescription}</p>
                  <p className="card-text">
                    Price &nbsp;
                    <span className="badge bg-primary">
                      {item.productPrice}
                    </span>
                  </p>
                </div>
                <div className="card-footer">
                  <p className="card.text">
                    Rating &nbsp;
                    <span className="badge bg-success">
                      4.5 &nbsp;
                      <i
                        className="fa-solid fa-star"
                        style={{ color: "gold" }}
                      ></i>
                    </span>
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
