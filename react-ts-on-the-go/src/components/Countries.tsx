
import { use } from "react";
import type { CountryType } from "../type";

export interface CountriesProps {
    countriesPromise: Promise<CountryType[]>;
}

export default function Countries({ countriesPromise }: CountriesProps) {
    const countries = use(countriesPromise);

    console.log("First country:", countries[0]);

    return (
        <div>
            <h2>Countries: {countries.length}</h2>

            {countries.map((country, index) => (
                <div key={country.alpha3Code || index}>
                    <h3>
                        {typeof country.name === "string"
                            ? country.name
                            : JSON.stringify(country.name)}
                    </h3>

                    <p>Capital: {country.capital}</p>
                    <p>Region: {country.region}</p>
                    <p>Population: {country.population}</p>
                </div>
            ))}
        </div>
    );
}
