import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { toast, Bounce } from "react-toastify";

let Like = ({ id }) => {
  let [likecolor, setlikecolor] = useState("white");
  let like = (id) => {
    if (likecolor == "white") {
      setlikecolor("red");
      fetch("http://localhost:4000/like/" + id, {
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
          if (value.ok) {
            toast.success(value.massage + " ❤️", {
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
          }
        });
      return;
    }

    if (likecolor == "red") {
      setlikecolor("white");
      fetch("http://localhost:4000/unlike/" + id, {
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
          if (value.ok) {
            toast.success(value.massage + " 💔", {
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
          }
        });
    }
  };
  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
        }}
        className="w-12 h-12 flex items-center justify-center bg-white/40 rounded-lg border-white/30 absolute top-4 right-4"
      >
        <FaHeart
          onClick={(e) => {
            like(id);
          }}
          style={{ color: likecolor }}
          className="text-[18px] cursor-pointer"
        />
      </button>
    </>
  );
};
export default Like;
