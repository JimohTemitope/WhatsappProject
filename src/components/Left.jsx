import React from "react";
import "./Left.css";
import { LuMessageSquareText } from "react-icons/lu";
import whaticon from "../assets/whaticon.jpg";
import aii from "../assets/aii.png";
import { IoMdCall } from "react-icons/io";
import { HiOutlineStatusOnline } from "react-icons/hi";
import { RiUserCommunityFill } from "react-icons/ri";
import { IoImagesOutline } from "react-icons/io5";
import { IoMdContact } from "react-icons/io";
import { IoIosPeople } from "react-icons/io";
import TeProfile from "../assets/TeProfile.jpeg";

const Left = () => {
  return (
    <section className="what_wrapper">
      <article className="what_holder">
        <div className="mess">
          <LuMessageSquareText />
        </div>

        <div className="mess_hold">
          <IoMdCall />
        </div>

        <div className="mess_hold">
          <HiOutlineStatusOnline />
        </div>

        <div className="mess_hold">
          <RiUserCommunityFill />
        </div>

        <div className="mess_hold">
          <IoIosPeople />
        </div>
      </article>

      <div className="meta_ai">
        <img src={aii} alt="" />
      </div>

      <article className="holder">
        <div className="mess_hold">
          <IoImagesOutline />
        </div>
      </article>

      <article className="holder">
        <img src={TeProfile} />
      </article>
    </section>
  );
};

export default Left;
