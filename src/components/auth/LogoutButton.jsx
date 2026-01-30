import React from "react";

const LogoutButton = () => {
    const logout = ()=>{
        localStorage.clear();
        window.location.href = "/"
    }
    return(
        <>
            <li >
                <summary><a href="#" onClick={logout}>Logout <i className="fa-solid fa-arrow-right-from-bracket"></i></a></summary>
            </li>
        </>
    )
}
export default LogoutButton;