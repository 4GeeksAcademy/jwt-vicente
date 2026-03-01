import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export const Login = () => {
    const baseURL = "https://organic-carnival-wrj9w9x5q9jrf7xx-3001.app.github.dev";
    const navigate = useNavigate();
    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: ""
    });


    const handleChange = (e) => {
        setLoginInfo({
            ...loginInfo,
            [e.target.name] : e.target.value
        });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(baseURL + '/api/login', {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(loginInfo)
            });
            if (!response.ok) {throw new Error("Invalid email or password")};

            const data = await response.json();
            console.log("Login confirmed", data);
            sessionStorage.setItem("jwt-token", data.token);
            navigate('/private')
        } catch(error) {
            console.error("Invalid user")
        }
    };

     return (
        <div className="card shadow p-4 container mt-5" style={{ width: "100%", maxWidth: "400px" }}>
            <h3 className="text-center mb-4">Login</h3>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Correo electrónico</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={loginInfo.email}
                        placeholder="nombre@ejemplo.com"
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Contraseña</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={loginInfo.password}
                        placeholder="••••••••"
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                    Submit
                </button>
            </form>
        </div>
    );
};