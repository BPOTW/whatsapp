import "./ContactSection.css";

import new_chat_icon from "../../../assets/icons/new-chat-icon.svg";
import ContactCard from "../../../components/ui/contact_card/ContactCard";
import menu_icon from "../../../assets/icons/menu-icon.svg";
import profile_img from "../../../assets/images/profile-img.png";
import { useState } from "react";

export default function ContactSection({selectedContactId}) {
  const [contacts, setContacts] = useState([
    {
      id:'1',
      name:'Zain Ali',
      last_msg:'theis is a test message',
      last_online_time:'10:20pm',
    },
    {
      id:'2',
      name:'Zain Ali',
      last_msg:'theis is a test message',
      last_online_time:'10:20pm',
    }
  ]);
  const [activeContact, setActiveContact] = useState('')

  const selectedContact = (id)=>{
    selectedContactId(id);
    setActiveContact(id);
  }


  return (
    <div id="contacts-section">
      <div className="header-div">
        <p>WhatsApp</p>
        <div className="header-icons-div">
          {/* <!--new-chat-icon --> */}
          <div className="icons">
            <img
              id="new-chat-icon"
              src={new_chat_icon}
              width="24px"
              height="24px"
              alt=""
              
            />
          </div>
          {/* <!--menu-icon --> */}
          <div className="icons">
            <img
              id="menu-icon"
              src={menu_icon}
              width="24px"
              height="24px"
              alt=""
              
            />
          </div>
        </div>
      </div>
      <div className="search-div">
        <div className="search" id="searchBox">
          {/* <!-- magnifier --> */}
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M21 21l-4.35-4.35"
              stroke="#667085"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <path
              d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
              stroke="#667085"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <input
            id="q"
            type="search"
            placeholder="Search or start new chat"
            aria-label="Search"
            autocomplete="off"
          />
          <button
            className="clear-btn hidden"
            id="clearBtn"
            aria-label="Clear search"
          >

            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="#333"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="filter-div">
        <div className="filter all"><p>All</p></div>
        <div className="filter"><p>Unread</p></div>
        <div className="filter"><p>Favorites</p></div>
        <div className="filter"><p>Groups</p></div>
      </div>
      <div className="contacts-div" id="contactsContainer">
        {
          contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              img={profile_img}
              name={contact.name}
              msg={contact.last_msg}
              time={contact.last_online_time}
              id={contact.id}
              selected={selectedContact}
              isActive={activeContact == contact.id ? true : false}
            />
          ))
        }
      </div>
    </div>
  )
}