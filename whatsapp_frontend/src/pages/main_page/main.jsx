import "./main.css"

import SideBar from "../../components/ui/side_bar/SideBar";
import ContactSection from "../../components/ui/contact_section/ContactSection";
import ChatSection from "../../components/ui/chat_section/ChatSection";
import { useState } from "react";

export default function MainPage() {
    const [chatEnable, setEnableChat] = useState(false);

    const selected = (id) => {
        console.log(id);
        setEnableChat(true)
    }
    return (
        <div id="main-body">
            <SideBar />
            <ContactSection selectedContactId={selected} />
            {
                chatEnable ? <ChatSection  /> :
                    <div id="chat-disable-div">
                        <div className="disable-chat-text">Select a contact to continue chat</div>
                    </div>
            }


        </div>
    )
}