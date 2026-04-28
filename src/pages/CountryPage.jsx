import { useParams, useNavigate } from "react-router-dom";
import useCountry from "../hooks/useCountry";
import "../styles/App.css";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!country) return null;

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country;

  const languageList = languages ? Object.values(languages) : [];
  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : [];

  return (
    <div className="country-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="country-page__layout">
        <img
          src={flags?.svg}
          alt={name?.common}
          className="country-page__flag"
        />

        <div>
          <h2>{name?.common}</h2>
          <p>{name?.official}</p>

          <p>Population: {population?.toLocaleString()}</p>
          <p>Region: {region}</p>
          <p>Subregion: {subregion}</p>
          <p>Capital: {capital?.[0]}</p>

          <p>Languages: {languageList.join(", ")}</p>
          <p>Currencies: {currencyList.join(", ")}</p>

          {borders && (
            <div>
              <strong>Borders:</strong>
              {borders.map((b) => (
                <span key={b} className="border-badge">
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryPage;