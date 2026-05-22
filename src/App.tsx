import './App.css'
import React from "react";
import {Route, Routes} from "react-router-dom";
import {LoginForm} from "./pages/login/LoginForm.tsx";
import {MainLayout} from "./components/layout/MainLayout.tsx";
// import {PrivateRoute} from "./components/routes/PrivateRoute.tsx";
import {AuthProvider} from "./context/AuthContext.tsx";
import {routes} from "./consts/routes.ts";

export const App = () => {

    return (
        <>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<LoginForm/>}/>
                    <Route
                        // element={<PrivateRoute/>}
                    >
                        {routes.map(route => <Route key={route.id} path={route.path} element={<MainLayout/>}>
                            <Route index element={<route.component/>}/>
                        </Route>)}
                    </Route>
                </Routes>
            </AuthProvider>
        </>

    )
}

