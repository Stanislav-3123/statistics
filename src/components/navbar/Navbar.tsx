import React from 'react';
import {routes} from "../../consts/routes.ts";
import {NavLink, useNavigate} from "react-router-dom";
import './navbar.css'
import {useAuth} from "../../context/AuthContext.tsx";

export const Navbar = () => {
    const {logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    return (
        <div className="nav-container">
            <h3>Меню</h3>
            {routes.map((item => <NavLink className="nav-link" key={item.id} to={item.path}
            >{<item.icon/>}{item.title}</NavLink>))}
            <button onClick={handleLogout}>Выйти</button>
        </div>
    );
};
