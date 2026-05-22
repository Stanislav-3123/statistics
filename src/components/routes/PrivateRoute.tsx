import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import {useAuth} from "../../context/AuthContext.tsx";

export const PrivateRoute = () => {
    const { isLoggedIn } = useAuth();
    const location = useLocation();

    return isLoggedIn ? (
        <Outlet />
    ) : (
        <Navigate to="/" replace state={{ from: location }} /> // Перенаправляем на страницу логина, сохраняя текущий путь
    );
};
