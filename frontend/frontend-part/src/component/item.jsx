import { useContext } from "react";
import { Context } from "../context/context";
import Like from "./like";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MdEditSquare } from "react-icons/md";
let Item = ({ element }) => {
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
  } = useContext(Context);
  return (
    <>
      <div className="border rounded-lg  border-slate-200 overflow-hidden bg-white hover:shadow-lg hover:shadow-slate-200 transition-all ease-in-out relative cursor-pointer">
        <img
          src={element.image}
          alt=""
          className="w-full h-56 object-cover rounded-lg"
        />
        <Like id={element._id} bool={element.isFavourite} />

        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <h6 className="text-[16px]font-medium">{element.title}</h6>
              <span className="text-xs text-slate-500">{element.date}</span>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">
            {element.story?.slice(0, 60)}
          </p>
          <div className="inline-flex items-center gap-2 text-[13px] text-cyan-600 bg-cyan-200/40  rounded mt-3 px-2 py-1">
            <FaMapMarkerAlt className="text-sm" />
            {element.visitedlocation?.join(", ")}
          </div>
          <div className="mt-2  flex items-center gap-2">
            <a href="/">
              <p
                onClick={(e) => {
                  removeDeta(element._id);
                }}
                className="btn-small-delete  cursor-pointer"
              >
                <MdDelete /> Delete
              </p>
            </a>
            <button
              onClick={(e) => {
                e.preventDefault(), popup(element);
              }}
              className="btn-small cursor-pointer"
            >
              <MdEditSquare /> Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Item;
