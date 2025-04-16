import React from "react";
import "./style.css"


const NavButton = ({name, url}) => {
    return (
        <a href={url} className="nav-button">
            {name}
        </a>
    )
}

export default NavButton
