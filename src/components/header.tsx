import "./header.css";
import useFetch from "../hooks/useFetch";
import logo from "../assets/logo.webp";
import hour from "../assets/icons/hour.svg";

const Menu = () => {
  const urlDolar = "https://api.bluelytics.com.ar/v2/latest";
  const { data, loading } = useFetch(urlDolar);

  const date = new Date(data?.last_update || null);
  const formatted = date.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <header className="header">
      <div className="logo">
        <img
          src={logo}
          className="logo_image"
          alt="Logo de Trader Libertario"
        />
      </div>
      <div className="nav_menu">
        <span className="info_last_act">
          <img src={hour} alt="" className="info_last_act_icon" />
          last update: {loading ? "Cargando..." : formatted}
        </span>
      </div>
    </header>
  );
};

export default Menu;
