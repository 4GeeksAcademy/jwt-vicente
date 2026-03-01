
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const baseURL = "https://organic-carnival-wrj9w9x5q9jrf7xx-3001.app.github.dev";

  useEffect(() => {
    const fetchPrivate = async () => {
      const token = sessionStorage.getItem("jwt-token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const resp = await fetch(`${baseURL}/api/private`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!resp.ok) {
          sessionStorage.removeItem("jwt-token");
          navigate("/login");
          return;
        }

        const data = await resp.json();
        setUser(data);
      } catch (error) {
        console.error("Error:", error.message);
        navigate("/login");
      }
    };

    fetchPrivate();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("jwt-token");
    navigate("/");
  };

  return (
    <div className="container mt-5 text-center">
      {user ? (
        <>
          <h2>Entraste exitosamente a la página privada</h2>
          <p>Bienvenido: {user.email}</p>
          <button className="btn btn-danger" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </>
      ) : (
        <p>Cargando datos privados...</p>
      )}
    </div>
  );
};