import { useEffect } from "react";
import "./LoadingBar.css";
export default function LoadingBar() {
    useEffect(()=>{
//         setTimeout(() => {
//     window.location.replace("./main-page.html");
// }, 2000);
    },[])
    return(
        <div className="loading-bar"></div>
    )
}