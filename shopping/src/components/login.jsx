import axios from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const submitform = (data) => {
    axios
      .post("http://127.0.0.1:4300/users/login", data)
      .then((response) => {
        console.log(response);

        if (response.data.data.role == "user") {
          localStorage.setItem("user", JSON.stringify(response.data.data));
          navigate("/");
        } else if (response.data.data.role == "admin") {
          localStorage.setItem("user", JSON.stringify(response.data.data));
          navigate("/adminDashBoard");
        } else {
          navigate("/login");
        }
      })
      .catch((e) => {
        console.log(e);
      });
  };
  return (
    <div className="d-flex justify-content-center">
      <form
        onSubmit={handleSubmit(submitform)}
        style={{ width: "450px", border: "1px solid black" }}
        className="mt-5 p-5 pb-1 rounded-3"
      >
        <h3 className="text-center">Login Form</h3>
        <div className="form-group">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            className="form-control"
            {...register("username", { required: true })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="userpassword" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            {...register("userpassword")}
          />
        </div>

        <button className="btn btn-primary me-2 mt-2" type="submit">
          Login
        </button>
        <button className="btn btn-danger mt-2" type="reset">
          Cancel
        </button>
        <br />
        <br />
        <p className="text-center">
          <Link to="/register" className="text-center">
            Don't have an account? Register
          </Link>
        </p>
      </form>
    </div>
  );
}
