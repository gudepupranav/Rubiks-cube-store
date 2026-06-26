import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogin = () => {
    login("Admin");

    navigate("/admin");
  };

  return (
    <div className="page">
      <form>
        <h2>Admin Login</h2>

        <p>
          Click below to login as
          administrator.
        </p>

        <button
          type="button"
          onClick={handleLogin}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;