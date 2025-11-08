import "./ChatBar.css";

import send_icon from "../../../assets/icons/send-msg-icon.svg";
import mic_icon from "../../../assets/icons/mic-icon.svg";
import emoji_icon from "../../../assets/icons/emoji-icon.svg";
import add_icon from "../../../assets/icons/add-icon.svg";
import { useEffect, useState } from "react";

export default function ChatBar({messageData}) {
  const [isTyping, setTyping] = useState(false);
  const [input, setInput] = useState('');

  const checkEnterKey = (e) => {
    if (e.key === "Enter") {
      sendMessage();
      setInput('');
    }
  };


  function typing(e) {
    let text = e.target.value;
    if (text != '') {
      setTyping(true);
    } else {
      setTyping(false);
    }
    setInput(text);
  }

  function sendMessage(){
    if(input != ''){
      messageData({
      msg:input,
      time:'19:10pm',
      type:'sent',
    });
    }
  }

  return (
    <div className="chat-bottom-bar">
      <div className="chat-bottom-msg-bar" id="chat-bottom-msg-bar">
        <div className="bottom-add-icon-div">
          <img src={add_icon} alt="" />
        </div>
        <div className="bottom-emoji-icon-div">
          <img src={emoji_icon} alt="" />
        </div>
        <input
          id="input-msg"
          type="text"
          value={input}
          onChange={typing}
          onKeyUp={checkEnterKey}
          placeholder="Type a message"
          aria-label="Message"
          autoComplete="off"
        />

        {
          isTyping
            ?
            <div id="send-btn-send" className="bottom-send-icon-div">
              <img
                className="bottom-send-icon"
                src={send_icon}
                alt=""
                onClick={sendMessage}
              />
            </div>

            :
            <div id="send-btn-mic" className="bottom-mic-icon-div">
              <img
                className={mic_icon}
                src={mic_icon}
                alt=""
                srcset=""
              />
            </div>
        }
      </div>
    </div>
  )
}