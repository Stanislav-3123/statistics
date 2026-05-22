import React, { createContext, useState, useContext, useEffect } from 'react';
type AuthContextType = {

}
const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // null если не авторизован, объект с данными пользователя если авторизован

    useEffect(() => {
        // Попробуем получить данные из localStorage при загрузке приложения
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData)); // Сохраняем данные в localStorage
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user'); // Удаляем из localStorage
    };

    const value = {
        user,
        login,
        logout,
        isLoggedIn: !!user, // Булево значение: true, если user не null
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};