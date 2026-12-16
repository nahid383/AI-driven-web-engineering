
import { Suspense } from "react";
import "./App.css";
import type { CountryType } from "./type";
import Countries from "./components/Countries";

const countriesPromise: Promise<CountryType[]> = fetch(
    "https://openapi.programming-hero.com/api/all"
).then(async (res) => {
    if (!res.ok) {
        throw new Error("Failed to fetch countries");
    }

    const data: CountryType[] = await res.json();

    return data;
});

function App() {
    return (
        <>
            <h2>World on the go.</h2>

            <Suspense fallback={<h3>Loading countries...</h3>}>
                <Countries countriesPromise={countriesPromise} />
            </Suspense>
        </>
    );
}

export default App;
