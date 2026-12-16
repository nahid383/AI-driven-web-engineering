
import { use } from "react";
import type { CountryType } from "../type";

interface CountriesProps {
    countriesPromise: Promise<CountryType[]>;
}

export default function Countries({ countriesPromise }: CountriesProps) {
    const countries = use(countriesPromise);

    return (
        <div className="countries-container">
            <h2>Countries: {countries.length}</h2>

            {countries.map((country) => (
                <div key={country.cca3} className="country-card">
                    <img
                        src={country.flags.flags.png}
                        alt={country.flags.flags.alt}
                        width="100"
                    />

                    <h3>{country.name.common}</h3>

                    <p>
                        Capital: {country.capital.capital?.join(", ") || "N/A"}
                    </p>

                    <p>Region: {country.region.region}</p>

                    <p>
                        Population: {country.population.population.toLocaleString()}
                    </p>
                </div>
            ))}
        </div>
    );
}
