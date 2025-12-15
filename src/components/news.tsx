import "./news.css";

const News = () => {
  const newsCatalog = [
    {
      type: "crypto",
      title: "Nexo compra la plataforma argentina de criptomonedas Buenbit",
      description:
        "La empresa cripto Nexo adquirió Buenbit para expandir sus servicios en América Latina y hacer de Buenos Aires un centro regional de cripto.",
      date: "2025-12-11",
      source: "Reuters",
    },
    {
      type: "economy",
      title: "Inflación de Argentina alcanza 31,4% interanual en noviembre",
      description:
        "Los datos oficiales muestran que la inflación sigue elevada y confirma un aumento en los precios, con subas en vivienda y alimentos.",
      date: "2025-12-11",
      source: "El País",
    },
    {
      type: "economy",
      title:
        "Argentina colocó US$1.000 millones de deuda en su regreso a los mercados",
      description:
        "El Gobierno emitió bonos en dólares tras varios años fuera del mercado, con fuerte demanda de inversores locales.",
      date: "2025-12-11",
      source: "El País",
    },
    {
      type: "economy",
      title:
        "Encuesta de Reuters: inflación mensual en Argentina sube por precios de la carne",
      description:
        "Una encuesta de economistas proyecta que la inflación mensual aumentó, empujada por el alza de los precios de la carne en noviembre.",
      date: "2025-12-10",
      source: "Reuters",
    },
    {
      type: "economy",
      title: "Milei presenta propuesta de reforma laboral al Congreso",
      description:
        "El presidente Javier Milei ingresó al Congreso un proyecto de reforma laboral para flexibilizar las condiciones de empleo, con fuerte rechazo sindical.",
      date: "2025-12-11",
      source: "Reuters",
    },
    {
      type: "economy",
      title: "Caputo celebra inflación más baja desde hace 8 años",
      description:
        "El ministro de Economía destacó la desaceleración de la inflación y la estabilidad relativa de los precios tras meses de políticas de austeridad.",
      date: "2025-12-11",
      source: "Infobae",
    },
  ];

  return (
    <>
      <section className="news">
        <h2 className="news_title">News Feed</h2>
        <p className="news_subtitle">Real-time market updates</p>
        <div className="news_category">
          <a href="#" className="news_category_link" id="all">
            All
          </a>
          <a href="#" className="news_category_link" id="all">
            Economy
          </a>
          <a href="#" className="news_category_link" id="all">
            Crypto
          </a>
          <a href="#" className="news_category_link" id="all">
            Tech
          </a>
        </div>
        <div className="news_catalog">
          {newsCatalog.map((item) => (
            <div className="news_catalog_new">
              <div className="news_catalog_new_info">
                <span
                  className="news_catalog_new_info_type"
                  style={
                    item.type === "economy"
                      ? { color: "var(--tag-economy-color)" }
                      : item.type === "crypto"
                      ? { color: "var(--tag-crypto-color)" }
                      : item.type === "technology"
                      ? { color: "var(--tag-technology-color)" }
                      : {}
                  }
                >
                  {item.type === "economy"
                    ? "Economia"
                    : item.type === "crypto"
                    ? "Crypto"
                    : "Tecnologia"}
                </span>
                <span className="news_catalog_new_info_time">{item.date}</span>
              </div>
              <h3 className="news_catalog_new_title">{item.title}</h3>
              <p className="news_catalog_new_description">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default News;
