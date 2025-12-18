import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Context } from "../context/context";
import { Bounce, ToastContainer, toast } from "react-toastify";
import Password from "./password";
let Register = () => {
  let { email, setEmail, password, setPassword, login, setlogin } =
    useContext(Context);
  let [msg, setmsg] = useState("");
  let navigate = useNavigate();

  let submit = () => {
    fetch("http://localhost:4000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email, password: password }),
      credentials: "include",
    })
      .then((value) => {
        return value.json();
      })
      .then((value) => {
        if (!value.ok) {
          return setmsg(value.massage);
        }
        setmsg("");
        toast.success(value.massage + "✅", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
        setEmail("");
        setPassword("");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      });
  };
  useEffect(() => {
    fetch("http://localhost:4000/getuser", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    })
      .then((value) => {
        return value.json();
      })
      .then((value) => {
        if (value.massage == "you are not login , please login") {
          return navigate("/register");
        }
        navigate("/");
      });
  }, []);
  return (
    <>
      <div className="h-screen bg-cyan-50 overflow-hidden relative">
        <div className="login-ui-box right-10 -top-40"></div>
        <div className="container h-screen flex  md:items-center md:justify-center mx-auto px-20">
          <div className="hidden  md:w-[70vh] h-[90vh] md:flex items-end bg-[url('https://tse2.mm.bing.net/th/id/OIP.lBE7I-Or4_uPgKCCbPmOQQHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3')] bg-cover bg-center rounded-lg p-10 z-50">
            <div>
              <h4 className="text-white text-3xl font-semibold ">
                Create Your <br /> Travel Stories
              </h4>
              <p className="text-[15px] text-white leading-6  pr-7 mt-4">
                Record your travel experience and memories in your travel
                journey
              </p>
            </div>
          </div>
          <div className="w-[100vw] relative p-3 mt-[200px] md:mt-[0] h-[400px] md:w-2/4 md:h-[75vh] bg-white md:rounded-r-lg:relative md:p-16 md:shadow-lg md:shadow-cyan-200/20">
            <form
              action=""
              onSubmit={(e) => {
                e.preventDefault(), submit();
              }}
            >
              <h3 className="text-2xl font-semibold mb-7">Create Acount</h3>
              <input
                type="email"
                name=""
                id=""
                placeholder="Email"
                className="input-box"
                value={email}
                required
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
              <Password />
              <button type="submit" className="btn-primary cursor-pointer">
                Create Acount
              </button>
              {msg ? <p className="text-red-400 text-center">{msg}</p> : ""}
              <p className="text-xs text-slate-500 text-center my-4">Or</p>
              <Link to="/login">
                <button className="btn-primary btn-light cursor-pointer">
                  Login
                </button>
              </Link>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
export default Register;
