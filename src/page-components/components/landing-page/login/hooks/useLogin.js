import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { initializeSocket } from "../../../../utils/socket";
const { REACT_APP_API_KEY } = process.env || {};

const useLogin = ({ formData }) => {
  const [loginData, setLoginData] = useState({});
  const [loginError, setLoginError] = useState({});
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  const navigate = useNavigate();

  const getUser = async (token) => {
    try {
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/user/getDetails`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      return res.data;
    } catch (error) {
      console.log(error, "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoginLoading(true);
    try {
      const res = await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/login`,
        formData
      );
      const token = res.data.token;
      localStorage.setItem("authToken", token);
      setLoginData(res.data);
      initializeSocket(token);
      toast.success("Login successfully !");
      const userData = await getUser(token);
      // Save user data in sessionStorage
      sessionStorage.setItem("userDetails", JSON.stringify(userData)); // Store user data as a string

      navigate("/welcome");
      // setTimeout(() => {
      //   navigate("/welcome");
      // }, 300);
    } catch (err) {
      console.log(err, "err");
      setLoginError(err);
      toast.error(
        err?.response?.data?.message || "Oops! somthing went wrong !",
        {
          className: "w-max",
          position: "top-center",
        }
      );
    }
    setIsLoginLoading(false);
  };

  return {
    handleSubmit,
    isLoginLoading,
    loginData,
    loginError,
  };
};

export default useLogin;
