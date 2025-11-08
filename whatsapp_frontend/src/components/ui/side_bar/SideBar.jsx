import "./SideBar.css";

import chat_icon from "../../../assets/icons/chat.svg";
import status_icon from "../../../assets/icons/status.svg";
import settings_icon from "../../../assets/icons/settings.svg";
import communites_icon from "../../../assets/icons/communites.svg";
import channel_icon from "../../../assets/icons/channel.svg";
import meta_icon from "../../../assets/icons/meta-icon.png";
import profile_img from "../../../assets/images/profile-img.png";

export default function SideBar() {
    return (
        <div id="side-bar">
            <div className="top-section">
                {/* <!-- chat-icon --> */}
                <div className="icons">
                    <img
                        id="chat-icon"
                        src={chat_icon}
                        width="24px"
                        height="24px"
                        alt=""
                        srcset=""
                    />
                </div>
                {/* <!-- status-icon --> */}
                <div className="icons">
                    <img
                        id="status-icon"
                        src={status_icon}
                        width="24px"
                        height="24px"
                        alt=""
                        srcset=""
                    />
                </div>
                {/* <!-- channel-icon --> */}
                <div className="icons">
                    <img
                        id="channel-icon"
                        src={channel_icon}
                        width="24px"
                        height="24px"
                        alt=""
                        srcset=""
                    />
                </div>
                {/* <!-- communities-icon --> */}
                <div className="icons">
                    <img
                        id="communities-icon"
                        src={communites_icon}
                        width="24px"
                        height="24px"
                        alt=""
                        srcset=""
                    />
                </div>
                <div id="seperator"></div>
                <div className="icons">
                    <img
                        id="meta-icon"
                        src={meta_icon}
                        width="25px"
                        height="25px"
                        alt=""
                        srcset=""
                    />
                </div>
            </div>
            <div className="bottom-section">
                {/* <!-- setting-icon --> */}
                <div className="icons">
                    <img
                        src={settings_icon}
                        width="24px"
                        height="24px"
                        alt=""
                        srcset=""
                    />
                </div>
                <div className="profile-img-div icons">
                    <img
                        className="profile-img"
                        src={profile_img}
                        alt=""
                        srcset=""
                    />
                </div>
            </div>
        </div>
    )
}