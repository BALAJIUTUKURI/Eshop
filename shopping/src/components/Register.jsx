import axios from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
export default function Register() {
  const { register, handleSubmit } = useForm();
  const submitform = (data) => {
    console.log(data);

    axios
      .post("http://127.0.0.1:4300/users/registration", data)
      .then((response) => alert(response.data.status));
  };
  return (
    <div className="d-flex justify-content-center">
      <form
        onSubmit={handleSubmit(submitform)}
        style={{ width: "450px", border: "1px solid black" }}
        className="mt-5 p-5 pb-1 rounded-3"
      >
        <h3 className="text-center">Registration Form</h3>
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
          <label htmlFor="useremail" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            {...register("useremail", { required: true })}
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
        <div className="form-group mb-3 ">
          <label htmlFor="userphone" className="form-label">
            Phone Number
          </label>
          <input
            type="number"
            className="form-control"
            {...register("userphone")}
          />
        </div>
        <button className="btn btn-primary me-2" type="submit">
          Register
        </button>
        <button className="btn btn-danger" type="reset">
          Cancel
        </button>
        <br />
        <br />
        <p className="text-center">
          <Link to="/login" className="text-center">
            Already have an account? Login
          </Link>
        </p>
      </form>
    </div>
  );
}
