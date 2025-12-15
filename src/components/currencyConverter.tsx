import Select from "react-select";
import settingsIcon from "../assets/icons/settings.svg";
import transferIcon from "../assets/icons/transfer.svg";

import "./currencyConverter.css";

export const CurrencyConverter = () => {
  const currencysOptions = [
    { value: "ARS", label: "ARS" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
  ];
  return (
    <div className="currency-converter">
      <header className="currency-converter-header">
        <h2 className="header-title">Currency Converter</h2>
        <div className="header-actions">
          <button className="header-action-config">
            <img src={settingsIcon} alt="" />
          </button>
        </div>
      </header>
      <div className="currency-converter-calculator">
        <div className="calculator-from">
          <label htmlFor="from-amount">Envias</label>
          <div className="from-amount-currency">
            <input
              type="number"
              id="from-amount"
              className="from-amount-input"
            />
            <Select
              className="from-amount-select"
              options={currencysOptions}
              defaultValue={currencysOptions[0]}
            />
          </div>
        </div>
        <div className="transfer-currency">
          <img src={transferIcon} alt="" />
        </div>
        <div className="calculator-to">
          <label htmlFor="to-amount">Envias</label>
          <div className="to-amount-currency">
            <input type="number" id="to-amount" className="to-amount-input" />
            <Select
              className="to-amount-select"
              options={currencysOptions}
              defaultValue={currencysOptions[0]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
