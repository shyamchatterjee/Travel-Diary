import { useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router";
import { Bounce, toast } from "react-toastify";
export let Context = createContext(null);
export let ContextFuntion = ({ children }) => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [login, setlogin] = useState(false);
  let [none, setnone] = useState("none");
  let [position, setposition] = useState("");
  let [storyheadline, setstoryheadline] = useState("Add story");
  let [visit, setvisit] = useState("");
  let [visitarray, setvisitarray] = useState([]);
  let [title, settitle] = useState("");
  let [date, setdate] = useState("");
  let [image, setimage] = useState("");
  let [story, setstory] = useState("");
  let [eror, seteror] = useState("");
  let [obj, setobj] = useState({});
  let [id, setid] = useState("");
  let [deta, setdeta] = useState([]);
  let showbutton = () => {
    if (none === "none") {
      setnone("block");
      setposition("fixed");
      return;
    }

    if (none == "block") {
      setnone("none");
      setposition("");
    }
  };
  let close = () => {
    setnone("none");
    setposition("");
    settitle("");
    setdate("");
    setimage("");
    setstory("");
    setvisitarray([]);
    setstoryheadline("Add story");
  };
  let popup = (element) => {
    setnone("block");
    setposition("fixed");
    setstoryheadline("Update story");
    setid(element?._id);
    settitle(element?.title);

    setdate(element?.date);
    setimage(element?.image);
    setstory(element?.story);
    setvisitarray([...visitarray, ...element?.visitedlocation]);
  };
  let navigate = useNavigate();
  let postsubmit = (title, date, image, story, visit) => {
    let obj = {
      title: title,
      date: date,
      image: image,
      story: story,

      visitedlocation: visit,
    };
    fetch("http://localhost:4000/postdeta", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(obj),
    })
      .then((value) => {
        return value.json();
      })
      .then((value) => {
        if (!value.ok) {
          return seteror(value.massage);
        }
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
      });
    settitle("");
    setdate("");
    setimage("");
    setstory("");
    setvisitarray([]);
    navigate("/");
  };
  let removeDeta = (id) => {
    console.log(id);

    fetch("http://localhost:4000/delete/" + id, {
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
          return seteror(value.massage);
        }
        return toast.success(value.massage + "✅", {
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
      });
  };
  let updatesubmit = (id, title, date, image, story, visitarray) => {
    let o = {
      id: id,
      title: title,

      date: date,
      image: image,
      story: story,
      visitedlocation: visitarray,
    };
    fetch("http://localhost:4000/update/" + o.id, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(o),
    })
      .then((value) => {
        return value.json();
      })
      .then((value) => {
        // console.log(value);
        if (!value.ok) {
          seteror(value.massage);
        }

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
        settitle("");
        setdate("");
        setimage("");
        setstory("");
        setvisitarray([]);
      });
  };
  return (
    <Context.Provider
      value={{
        setEmail,
        email,
        password,
        setPassword,
        login,
        setlogin,
        showbutton,
        none,
        position,
        storyheadline,
        close,
        popup,
        visit,
        setvisit,
        visitarray,
        setvisitarray,
        title,
        settitle,
        date,
        setdate,
        image,
        setimage,
        story,
        setstory,
        postsubmit,
        eror,
        obj,
        setobj,
        removeDeta,
        id,
        updatesubmit,
        deta,
        setdeta,
      }}
    >
      {children}
    </Context.Provider>
  );
};
