import "./dashboard.css";
import { CurrencyConverter } from "./currencyConverter.tsx";
import useFetch from "../hooks/useFetch.tsx";

import dolarIcon from "../assets/icons/dolar.svg";
import dolarBlueIcon from "../assets/icons/blue-dolar.svg";
import euroBlueIcon from "../assets/icons/blue-euro.svg";

export const Dashboard = () => {
  const urlDolar = "https://api.bluelytics.com.ar/v2/latest";
  const { data, loading } = useFetch(urlDolar);

  const date = new Date(data?.last_update || null);
  const formatted = date.toLocaleString("es-AR", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <section className="dashboard">
      <div className="dashboard-currency">
        <div className="dashboard-dolar-blue currency-container">
          <div className="dashboard-dolar-blue-header">
            <img src={dolarBlueIcon} alt="" className="currency-icon" />
            <span className="dolar-blue-header-date">{formatted}</span>
          </div>
          <div className="dolar-blue-info">
            <h2 className="currency-title">Dolar Blue</h2>
            <div className="dolar-blue-price price">
              <div className="dolar-blue-price-buy price-card">
                <span className="dolar-blue-price-label">Compra</span>
                <span className="dolar-blue-price-value">
                  {loading ? "Cargando..." : `$ ${data?.blue.value_buy}`}
                </span>
              </div>
              <div className="dolar-blue-price-sell price-card">
                <span className="dolar-blue-price-label">Venta</span>
                <span className="dolar-blue-price-value">
                  {loading ? "Cargando..." : `$ ${data?.blue.value_avg}`}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="dashboard-dolar-oficial currency-container">
          <div className="dashboard-dolar-oficial-header">
            <img src={dolarIcon} alt="" className="currency-icon" />
            <span className="dolar-oficial-header-date">{formatted}</span>
          </div>
          <div className="dolar-oficial-info">
            <h2 className="currency-title">Dolar Oficial</h2>
            <div className="dolar-oficial-price price">
              <div className="dolar-oficial-price-buy price-card">
                <span className="dolar-oficial-price-label">Compra</span>
                <span className="dolar-oficial-price-value">
                  {loading ? "Cargando..." : `$ ${data?.oficial.value_buy}`}
                </span>
              </div>
              <div className="dolar-oficial-price-sell price-card">
                <span className="dolar-oficial-price-label">Venta</span>
                <span className="dolar-oficial-price-value">
                  {loading ? "Cargando..." : `$ ${data?.oficial.value_avg}`}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="dashboard-blue-euro currency-container">
          <div className="dashboard-blue-euro-header">
            <img src={euroBlueIcon} alt="" className="currency-icon" />
            <span className="blue-euro-header-date">{formatted}</span>
          </div>
          <div className="blue-euro-info">
            <h2 className="currency-title">Euro Blue</h2>
            <div className="blue-euro-price price">
              <div className="blue-euro-price-buy price-card">
                <span className="blue-euro-price-label">Compra</span>
                <span className="blue-euro-price-value">
                  {loading ? "Cargando..." : `€ ${data?.blue_euro.value_buy}`}
                </span>
              </div>
              <div className="blue-euro-price-sell price-card ">
                <span className="blue-euro-price-label">Venta</span>
                <span className="blue-euro-price-value">
                  {loading ? "Cargando..." : `€ ${data?.blue_euro.value_avg}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CurrencyConverter />
    </section>
  );
};
