import "./ChatSection.css";

import profile_img from "../../../assets/images/profile-img.png";
import menu_icon from "../../../assets/icons/menu-icon.svg";
import search_icon from "../../../assets/icons/search-icon.svg";
import call_icon from "../../../assets/icons/call-icon.svg";
import ChatBar from "../chat-bar/ChatBar";
import { useState } from "react";

export default function ChatSection() {

  const [messages, addMessages] = useState([]);
  
  const messageData = (data)=>{
    console.log(data);
    addMessages([...messages,data]);
  }


  return (
    <div id="chat-section" className="chat-section">
      <div className="chat-top-bar">
        <div className="chat-top-profile-img-div">
          <img id="chat-top-profile-img" src={profile_img} alt="" srcset="" />
        </div>
        <div className="chat-top-nam-time-div">
          <div className="chat-top-name" id="chat-top-name">Zain Ali</div>
          <div className="chat-top-time">Click for contact info</div>
        </div>
        <div className="chat-top-icons-div">
          <div className="chat-top-search-icon">
            <img
              src={call_icon}
              width="28px"
              height="28px"
              alt=""
              srcset=""
            />
          </div>
          <div className="chat-top-search-icon">
            <img
              src={search_icon}
              width="28px"
              height="28px"
              alt=""
              srcset=""
            />
          </div>
          <div className="chat-top-menu-icon">
            <img
              src={menu_icon}
              width="28px"
              height="28px"
              alt=""
              srcset=""
            />
          </div>
        </div>
      </div>
      <div className="chat-msg-section">
        <div className="messages" id="messages">
          {
            messages.map((message, index) => (
              <div key={index} class={`message ${message.type}`}>
                <p class="text">{message.msg}</p>
                <div class="meta">
                  <span class="time">{message.time}</span>
                </div>
              </div>
            ))
          }
        </div>
      </div>
      <ChatBar messageData={messageData} />
    </div>
  );
}