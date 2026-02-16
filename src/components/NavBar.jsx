import React from "react";
import "./NavBar.css";
import {
  Linkedin,
  Search,
  House,
  Users,
  Briefcase,
  MessageSquare,
  Bell,
  ShieldUser,
} from "lucide-react";

const NavBar = () => {
  return (
    <>
      <div className="nav">
        <div className="i">
          <Linkedin className="i-l"></Linkedin>
        </div>
        <div className="search">
          <div className="search-main">
            <Search className="i-s"></Search>
            <input type="text" placeholder="Search" />
          </div>
        </div>
        <div className="home">
          <House className="i-h"></House>
          <p>Home</p>
        </div>
        <div className="home">
          <Users className="i-h"></Users>
          <p>My Network</p>
        </div>
        <div></div>
        <div className="home">
          <Briefcase className="i-h"></Briefcase>
          <p>Job</p>
        </div>
        <div className="home">
          <MessageSquare className="i-h"></MessageSquare>
          <p>Message</p>
        </div>
        <div className="home">
          <Bell className="i-h"></Bell>
          <p>navigation</p>
        </div>
        <div className="home">
          <ShieldUser className="i-h"></ShieldUser>
          <p>Me</p>
        </div>
      </div>
    </>
  );
};

export default NavBar;