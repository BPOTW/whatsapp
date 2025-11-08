import"./ContactCard.css";
import arrow_down_icon from "../../../assets/icons/arrowdown-icon.svg"
export default function ContactCard({id, img, name, time, msg, isActive, selected}) {


  function selectContact() {
    selected(id);
  }
    return(
        <div class={`contact-card ${isActive ? 'active' : ''}`} onClick={selectContact}>
            <img
              class="msg-card-profile-pic"
              src={img}
              alt=""
              srcset=""
            />
            <div class="nam-msg-tim-div">
              <div class="name-msg-div">
                <div class="name">{name}</div>
                <div class="time">{time}</div>
              </div>
              <div class="time-options-div">
                <div class="msg">
                  {msg}
                </div>
                <div class="options-icon">
                  <img class="contact-card-option-icon"
                    src={arrow_down_icon}
                    width="28px"
                    height="28px"
                    alt=""
                  />
            
                </div>
              </div>
            </div>
          </div>
    );
}