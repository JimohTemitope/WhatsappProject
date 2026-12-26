import "./WhatsApp.css";
import Scroll from "./Scroll";

import TeProfile from "../assets/TeProfile.jpeg";
import { TbPinned } from "react-icons/tb";
import { MdKeyboardArrowDown } from "react-icons/md";
import TePost from "../assets/TePost.jpeg";
import EmiProfile from "../assets/EmiProfile.jpeg";
import EmiPost from "../assets/EmiPost.jpeg";
import LoProfile from "../assets/LoProfile.jpeg";
import LoPost from "../assets/LoPost.mp4";
import bProfile from "../assets/bProfile.jpg";
import bPost from "../assets/bPost.jpeg";
import OliProfile from "../assets/OliProfile.jpeg";
import OliPost from "../assets/OliPost.jpeg";
import EsPost from "../assets/EsPost.jpeg";
import EsProfile from "../assets/EsProfile.jpeg";
import DaProfile from "../assets/DaProfile.jpeg";
import DaPost from "../assets/DaPost.jpeg";
import AhProfile from "../assets/AhProfile.jpg";
import AhPost from "../assets/AhPost.jpg";
import AkProfile from "../assets/AkProfile.jpg";
import AkPost from "../assets/AkPost.jpg";
import AyProfile from "../assets/AyProfile.jpg";
import AyPost from "../assets/AyPost.jpg";
import BoProfile from "../assets/BoProfile.jpeg";
import BoPost from "../assets/BoPost.jpeg";
import DavProfile from "../assets/DavProfile.jpeg";
import DavPost from "../assets/DavPost.jpeg";
import DiProfile from "../assets/DiProfile.jpeg";
import DiPost from "../assets/DiPost.jpeg";
import FatProfile from "../assets/FatProfile.jpg";
import FatPost from "../assets/FatPost.jpg";
import shiProfile from "../assets/shiProfile.jpeg";
import shiPost from "../assets/shiPost.jpeg";
import StProfile from "../assets/StProfile.jpeg";
import stPost from "../assets/stPost.jpeg";
import SuProfile from "../assets/SuProfile.jpg";
import SuPost from "../assets/SuPost.jpg";
import RoProfile from "../assets/RoProfile.jpeg";
import RoPost from "../assets/RoPost.jpeg";
import RaProfile from "../assets/RaProfile.jpg";
import RaPost from "../assets/RaPost.jpg";
import OnProfile from "../assets/OnProfile.jpeg";
import OnPost from "../assets/OnPost.jpeg";
import ViProfile from "../assets/ViProfile.jpeg";
import SoPost from "../assets/SoPost.jpeg";
import ViPost from "../assets/ViPost.jpeg";
import VicProfile from "../assets/VicProfile.jpg";
import VicPost from "../assets/VicPost.jpg";
import RuProfile from "../assets/RuProfile.jpg";
import RuPost from "../assets/RuPost.jpg";
import NiProfile from "../assets/NiProfile.jpg";
import NiPost from "../assets/NiPost.jpg";
import Fra from "../assets/Fra.jpg";
import FraPost from "../assets/FraPost.jpg";
import MarProfile from "../assets/MarProfile.jpg";
import MarPost from "../assets/MarPost.jpg";
import Left from "./Left";
import Right from "./Right";

const WhatsApp = () => {
  return (
    <section className="appHolder">
      <article className="appWrapper">
        <div className="appleft">
          <Left />
        </div>

        <div className="appmiddle">
          <div className="headerHolder">
            <h3>WhatsApp</h3>
            <div className="header">
              <h2>:</h2>
              <span>+</span>
            </div>
          </div>
          <div className="search">
            <div className="search1">
              <img src="ser2.png" />
              <input type="search" placeholder="Search or start a new chat" />
            </div>
          </div>

          <article className="btnholder">
            <button className="btn1">All</button>
            <button className="btn2">Unread 141</button>
            <button className="btn3">Favourites</button>
            <button className="btn4">&#9662;</button>
          </article>

          <article className="scrollholder">
            <div className="scroll1">
              <div className="scrol2">
                <img src="arch.png" />
                <p>Archived</p>

                <div className="scrol3">
                  <span>10</span>
                </div>
              </div>
            </div>

            <article className="hover9">
              <Scroll
                ogo={true}
                bg={TeProfile}
                Name="Temitope (You)"
                Name2="Energy Hub"
                time="10:21"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RuProfile}
                Name="Rufus Emmanuel"
                Name2="Agba Coder in town"
                time="11:21"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={Fra}
                Name="Franklin"
                Name2="How far i don finish my code oo..."
                time="10:21"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={EsPost}
                Name="Esther"
                Name2="Favourite person of God"
                time="10:21"
                pin={<TbPinned className="pin" />}
                no="2"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={NiProfile}
                Name="Nicholas"
                Name2="Networker"
                time="9:00"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AhProfile}
                Name="AHIWE"
                Name2="How far Tope Paste your aza"
                time="10:21"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={SuProfile}
                Name="Success"
                Name2="I,m good and you"
                time="5:21"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={OliProfile}
                Name="Olivia"
                Name2="Tope 1 need lip gloss"
                time="6:21"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={ViProfile}
                Name="Victor"
                Name2="How far make i show"
                time="8:00"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={VicProfile}
                Name="Victory"
                Name2="Bring lip gloss and face mask..."
                time="13:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={MarProfile}
                Name="Marvellous God"
                Name2="Tope how are you doing"
                time="12:02"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={shiProfile}
                Name="Shina mhi"
                Name2="How far you don do your media query"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="5"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={StProfile}
                Name="Steven"
                Name2="I don send your money"
                time="11:05"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={bProfile}
                Name="Jesse"
                Name2="Have you done your assignment"
                time="14:06"
                pin={<TbPinned className="pin" />}
                no="4"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AkProfile}
                Name="Akubs"
                Name2="make men mount"
                time="9:01"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={LoProfile}
                Name="Asst. class rep"
                Name2="No ooo he dey okay like that"
                time="03:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={EmiProfile}
                Name="Mary"
                Name2="Tope no dey do like that"
                time="16:08"
                pin={<TbPinned className="pin" />}
                no="6"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DaProfile}
                Name="Daniel TCA"
                Name2="Madam no dey do like that"
                time="19:41"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={OnProfile}
                Name="Oncho"
                Name2="No vex i no mean am"
                time="3:08"
                pin={<TbPinned className="pin" />}
                no="7"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DiProfile}
                Name="Divine TCa"
                Name2="Bring lip gloss for me"
                time="18:09"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DavProfile}
                Name="fatiu"
                Name2="i wan buy kuli kuli"
                time="20:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={BoProfile}
                Name="tiwa mhi"
                Name2="i don get new collection oo"
                time="23:09"
                pin={<TbPinned className="pin" />}
                no="5"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RaProfile}
                Name="Raymond"
                Name2="no dey laugh if i dey talk"
                time="22:01"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AyProfile}
                Name="Ayomide"
                Name2="i wan buy kuli kuli"
                time="09:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RoProfile}
                Name="Royal"
                Name2="i don see your cord oo"
                time="08:04"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={FatProfile}
                Name="David"
                Name2="my seat mate"
                time="20:01"
                pin={<TbPinned className="pin" />}
                no="9"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={SoPost}
                Name="Sochima"
                Name2="I'm a Barber"
                time="17:01"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DavPost}
                Name="David"
                Name2="i wan buy kuli kuli"
                time="20:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={SuPost}
                Name="Success2"
                Name2="Come read with me"
                time="20:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={BoPost}
                Name="tiwa mhi2"
                Name2="i wan buy kuli kuli"
                time="20:01"
                pin={<TbPinned className="pin" />}
                no="1"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={bPost}
                Name="Jesse2"
                Name2="i want more of this"
                time="23:01"
                pin={<TbPinned className="pin" />}
                no="2"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AhPost}
                Name="Ahiwe2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DavPost}
                Name="Fatiu2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={FatPost}
                Name="David2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DaPost}
                Name="Daniel"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={DiPost}
                Name="Divine2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={EsPost}
                Name="Esther2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={FraPost}
                Name="Franklin2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={SoPost}
                Name="Sochima2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={NiPost}
                Name="Nicholas2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={OnPost}
                Name="Oncho2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={OliPost}
                Name="Olivia2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AkPost}
                Name="Akubs2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={AyPost}
                Name="Ayomide2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={ViPost}
                Name="Victor2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RoPost}
                Name="Royal"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RaPost}
                Name="Raymond2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={shiPost}
                Name="Shina mhi2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={RuPost}
                Name="Rufus2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={stPost}
                Name="Steven2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />

              <Scroll
                bg={TePost}
                Name="temi2"
                Name2="how are you"
                time="10:01"
                pin={<TbPinned className="pin" />}
                no="3"
                num={true}
                drop={<MdKeyboardArrowDown />}
              />
            </article>
          </article>
        </div>

        <div className="appright">
          <Right />
        </div>
      </article>
    </section>
  );
};

export default WhatsApp;
