import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Bounce, toast } from "react-toastify";
import Usehook from "./hooks/usehooks";

import { FaPlus } from "react-icons/fa6";

import { Context } from "../context/context";
import { IoMdClose } from "react-icons/io";

import Item from "./item";
import Search from "./search";
let Home = () => {
  let navigate = useNavigate();
  let [name, setname] = useState("");

  let {
    none,
    showbutton,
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
  } = useContext(Context);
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

          navigate("/login");
        }
        setname(value.user?.useremail);
      });
  }, []);

  let logout = () => {
    fetch("http://localhost:4000/logout", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    })
      .then((value) => {
        return value.json();
      })
      .then((value) => {});
  };
  let deletee = (item) => {
    let deletedeta = visitarray.filter((element) => {
      if (element !== item) {
        return element;
      }
    });
    setvisitarray(deletedeta);
  };

  return (
    <>
      <div style={{ width: "100%", height: "100%", position: position }}>
        <div className="bg-white flex items-center   justify-between px-10 py-2 drop shadow sticky top-0 z-10">
          <Link to="/">
            <h1 className="font-bold text-2xl text-[3vw]  md:text-2xl flex flex-wrap">
              <span className="text-blue-400">Travel</span>
              <span className="text-blue-800">Diary</span>
            </h1>
          </Link>
          <Search />

          <div className="flex flex-row  items-center gap-3">
            <div className="round bg-slate-100   text-slate-950">
              {name ? name[0].toUpperCase() : ""}
            </div>
            <div className="hidden md:block">
              <p className="text-lg font-medium">{name}</p>
              <a href="/">
                {" "}
                <button
                  className="text-sm cursor-pointer text-red-600 underline "
                  onClick={logout}
                >
                  Logout
                </button>
              </a>
            </div>
            <a href="/">
              <button
                className="text-[2vw] cursor-pointer  text-red-600 underline md:hidden"
                onClick={logout}
              >
                Logout
              </button>
            </a>
          </div>
        </div>
        <div className=" hidden md:block  md:container  md:mx-auto md:py-10 ">
          <div className="flex  gap-7">
            <div className="md:flex-1 flex justify-center items-center">
              {deta?.length > 0 ? (
                <div className=" flex justify-center items-center flex-col md:grid grid-cols-2 gap-4">
                  {deta?.map((element, index) => {
                    return <Item element={element} />;
                  })}
                </div>
              ) : (
                <div>Empty Card Hare</div>
              )}
            </div>

            <div className="w-[320px]"></div>
          </div>
        </div>
        <div className="mt-[30px] w-full flex justify-center items-center md:hidden">
          <div className="w-full flex justify-center items-center">
            {eror ? eror : ""}
            {deta?.length > 0 ? (
              <div className=" flex justify-center items-center flex-col md:grid grid-cols-2 gap-4">
                {deta?.map((element, index) => {
                  return <Item element={element} />;
                })}
              </div>
            ) : (
              <div>Empty Card Hare</div>
            )}
          </div>
        </div>
        <div
          className="w-full h-full"
          style={{
            position: "fixed",
            right: 10,
            bottom: 10,

            display: none,
            zIndex: 999,
            backgroundColor: "rgba(0,0,0,0.2",
          }}
        >
          <div className="w-full h-full flex justify-center items-center">
            <div className="w-[80vw] md:w-[40%] h-[80vh] bg-white rounded-lg mx-auto mt-14 p-5  overflow-y-scroll scrollbar z-50">
              <form
                action=""
                onSubmit={(e) => {
                  e.preventDefault(),
                    storyheadline === "Add story"
                      ? postsubmit(title, date, image, story, visitarray)
                      : updatesubmit(id, title, date, image, story, visitarray);
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[20px]">{storyheadline}</h3>

                  <div className="flex items-center gap-3 bg-cyan-50/50 p-2 rounded-l-lg">
                    <a href="/">
                      <button type="submit" className="btn-small">
                        <FaPlus /> {storyheadline}
                      </button>
                    </a>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <IoMdClose
                        className="text-xl text-slate-400"
                        onClick={close}
                      />
                    </button>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 pt-4">
                  <label className="input-label">Title</label>
                  <input
                    type="text"
                    value={title}
                    name=""
                    id=""
                    className="text-2xl text-slate-900 outline-none "
                    placeholder="Once Upon A Time..."
                    onChange={(e) => {
                      settitle(e.target.value);
                    }}
                  />
                  <div className="w-[150px] mt-[20px] flex items-center justify-center gap-1 text-xs font-medium bg-cyan-50 text-[#05b6d3] shadow-cyan-100/0 border border-cyan-100 rounded-sm px-3 py-[3px];">
                    <input
                      type="date"
                      value={date}
                      name=""
                      id=""
                      onChange={(e) => {
                        setdate(e.target.value);
                      }}
                    />
                  </div>
                  <label className="input-label mt-[20px]">Image</label>
                  <input
                    type="text"
                    name=""
                    id=""
                    value={image}
                    className="text-2xl text-slate-900 outline-none "
                    placeholder="Upload Image Link..."
                    onChange={(e) => {
                      setimage(e.target.value);
                    }}
                  />
                  <label className="input-label mt-[20px]">Stroy</label>
                  <textarea
                    value={story}
                    name=""
                    id=""
                    className="h-[150px] p-3 bg-slate-200 boder-0 outline-0"
                    placeholder="Story..."
                    onChange={(e) => {
                      setstory(e.target.value);
                    }}
                  ></textarea>

                  <label className="input-label mt-[20px]">
                    Visitedlocation
                  </label>
                  <div className="flex flex-row items-center gap-2">
                    {visitarray.map((element) => {
                      return (
                        <div className="flex items-center gap-3 bg-cyan-50/50 p-2 rounded-l-lg ">
                          <div className="btn-small">
                            <p>{element}</p>
                            <IoMdClose
                              onClick={() => {
                                deletee(element);
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}{" "}
                  </div>
                  <div className="flex items-center  ">
                    <input
                      type="text"
                      name=""
                      id=""
                      value={visit}
                      className="text-2xl text-slate-900 outline-none "
                      placeholder="Visitedlocation..."
                      onChange={(e) => {
                        setvisit(e.target.value);
                      }}
                    />
                    <button
                      className="btn-small"
                      onClick={(e) => {
                        e.preventDefault(),
                          setvisitarray([...visitarray, visit], setvisit(""));
                      }}
                    >
                      <FaPlus />
                    </button>
                  </div>
                  {eror ? <p>{eror}</p> : ""}
                </div>
              </form>
            </div>
          </div>
        </div>
        <button
          style={{ zIndex: 999 }}
          className="w-16 h-16 flex items-center justify-center rounded-full bg-primary hover:bg-cyan-400  fixed right-10 bottom-10 cursor-pointer  "
          onClick={showbutton}
        >
          <FaPlus className="text-white text-2xl" />
        </button>
      </div>
    </>
  );
};
export default Home;
