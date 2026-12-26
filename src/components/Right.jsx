import React from "react";
import "./Right.css";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoIosContact } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdVideoCall } from "react-icons/md";
import { SiMetaai } from "react-icons/si";
import logo from "../assets/logo2.png";

const Right = () => {
  return (
    <>
      <section className="main_b">
        <article className="wrapper">
          <div className="logo">
            <img src={logo} alt="" />
          </div>
          <div className="first_txt">
            <p>Voice and video calling is now available </p>
          </div>
          <div className="second_txt">
            <p>Now you can make and join calls on WhatsApp Web.</p>
          </div>
          <div className="Button1">
            <button>Go to Calls </button>
          </div>
        </article>
        <article className="down_wrapper">
          <div className="icons">
            <IoDocumentTextOutline className="icons1" />
          </div>
          <div className="icons">
            <IoIosContact className="icons1" />
          </div>
          <div className="icons">
            <MdOutlineMailOutline className="icons4" />
          </div>
          <div className="icons">
            <MdVideoCall className="icons3" />
          </div>
          <div className="icons">
            <SiMetaai className="icons2" />
          </div>
        </article>
        <article className="txt_hold">
          <div className="icons_txt">
            <p>Send document</p>
          </div>
          <div className="icons_txt">
            <p>Add contact</p>
          </div>
          <div className="icons_txt">
            <p>Invite a friend</p>
          </div>
          <div className="icons_txt">
            <p>New call</p>
          </div>
          <div className="icons_txt">
            <p>Ask Meta AI</p>
          </div>
        </article>
      </section>
    </>
  );
};

export default Right;
