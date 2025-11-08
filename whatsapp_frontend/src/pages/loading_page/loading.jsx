import "./loading.css"
import LoadingBar from "../../components/ui/loading_bar/LoadingBar";
import whatsapp_icon from "../../assets/images/whatsapp-logo.png"
import lock_icon from "../../assets/icons/lock-icon.png"

export default function LoadingPage() {
    return(
        <>
            <div id="body">
        <div className="container">
            <img className="whatsapp-logo" src={whatsapp_icon} width="90px" height="90px" alt="" srcset=""/>
            <p>WhatsApp</p>
            <LoadingBar/>
            <div className="bottom-icon-text">
                <img src={lock_icon} width="22px" height="22px" alt="" srcset=""/>
                <p>End-to-end encrypted</p>
            </div>
        </div>
    </div>
        </>
    )
}