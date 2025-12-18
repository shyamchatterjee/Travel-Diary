import { useContext, useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Context } from "../context/context";
let Password = () => {
  let { password, setPassword } = useContext(Context);
  let [show, setshow] = useState(false);

  let notshowfunction = () => {
    setshow(true);
  };
  let showfunction = () => {
    setshow(false);
  };

  return (
    <div className="input-box flex items-center justify-between">
      <input
        type={show ? "text" : "password"}
        name=""
        value={password}
        id=""
        className=" border-0 outline-0"
        placeholder="Password"
        onChange={(e) => {
          setPassword(e.target.value), console.log(e.target.value);
        }}
      />
      {show ? (
        <FaEye onClick={showfunction} className="text-[15px] cursor-pointer" />
      ) : (
        <FaEyeSlash
          className="text-[15px] cursor-pointer"
          onClick={notshowfunction}
        />
      )}
    </div>
  );
};
export default Password;
