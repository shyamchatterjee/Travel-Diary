import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Context } from "../../context/context";

let Usehook = () => {
  let [searchvalue, setsearchvalue] = useState("");
  let { eror, seteror, deta, setdeta } = useContext(Context);
  let navigate = useNavigate();
  useEffect(() => {
    fetch("http://localhost:4000/getdeta", {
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
        if (!value.ok) {
          return navigate("/login");
        }
        setdeta(value.deta);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:4000/search?name=" + searchvalue, {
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
        setdeta(value.deta);
      });
  }, [searchvalue]);

  return { searchvalue, setsearchvalue };
};
export default Usehook;
