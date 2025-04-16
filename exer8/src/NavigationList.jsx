import React from "react";
import NavButton from "./NavButton";
import "./style.css"
function NavigationList(props) {
  let menus = props.data;


  return (
    <nav className="navigation">
      {menus.map((menus) => (
        <NavButton key={menus.id} name={menus.name} url={menus.url} />
      ))}
    </nav>
  );
}

export default NavigationList