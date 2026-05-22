import React from 'react';
import {Outlet} from 'react-router-dom';
import {Navbar} from "../navbar/Navbar.tsx";
// import {useAuth} from "../../context/AuthContext.tsx";

export const MainLayout = () => {
    // const { logout } = useAuth();
    // const navigate = useNavigate();

    // const handleLogout = () => {
    //     logout();
    //     navigate('/'); // Redirect to login page after logout
    // };

    return (
        <div style={{display: 'flex', height: '100vh'}}>
            <Navbar/>
            <div style={{flex: 1, padding: '20px'}}>
                <Outlet/>
            </div>
        </div>
    );
};
