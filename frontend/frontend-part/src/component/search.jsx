import { useContext, useEffect, useState } from "react";
import Usehook from "./hooks/usehooks";

let Search = () => {
  let { setsearchvalue, searchvalue } = Usehook();

  return (
    <div className=" hidden   md:w-[350px] bg-slate-100 h-[38px] md:flex  justify-between items-center p-[12px] rounded-[5px]">
      <input
        type="text"
        name=""
        id=""
        className=" boder-0 outline-0 bg-transparent h-[30px]"
        placeholder="Search Notes..."
        onChange={(e) => {
          setsearchvalue(e.target.value);
        }}
      />
      <img
        src="https://www.freeiconspng.com/thumbs/search-icon-png/search-icon-png-5.png"
        width={15}
        height={15}
        alt=""
      />
    </div>
  );
};

export default Search;
