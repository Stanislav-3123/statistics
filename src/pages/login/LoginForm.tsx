import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {login} from "../../api/user.ts";

export const LoginForm = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await login(username, password)
            if (response.status === 200) {
                navigate('/buyer')
            } else if (response.status != 200) {
                alert(`${response.status}`)
                setUsername("")
                setPassword("")
            }
        } catch (error) {
            console.error("Login error:", error)
        }
    };

    return <form
        onSubmit={handleSubmit}
        className="login-form-container">
        <h2>Login</h2>
        <div className="form-group">
            <h3>Login</h3>
            <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}/>
        </div>
        <div className="form-group">
            <h3>Password</h3>
            <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}/>
        </div>
        <button
            type="submit">Login
        </button>
    </form>
}