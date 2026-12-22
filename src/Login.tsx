import type { KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import useLocalStorage from "./hooks/useLocalStorage";

const Login = () => {
  const [nickname, setNickname] = useLocalStorage("nickname");
  const navigate = useNavigate();

  const onKeyUp = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") {
      return;
    }
    const value = e.currentTarget.value.trim();
    if (value === "") {
      return;
    }
    setNickname(value);
    navigate("/");
  };

  return (
    <div className="login-page">
      <h2>Login form</h2>
      <input
        placeholder={nickname || "Enter your nickname"}
        onKeyUp={onKeyUp}
        autoFocus
      />
    </div>
  );
};

export default Login;
