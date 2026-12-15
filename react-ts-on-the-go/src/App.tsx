
import { Suspense } from 'react';
import './App.css';
import type { CountryType } from './type';
import Countries from './components/Countries';

const countriesPromise = async (): Promise<CountryType[]> => {
    const res = await fetch('https://openapi.programming-hero.com/api/all');

    if (!res.ok) {
        throw new Error("Failed to fetch countries");
    }

    const data: CountryType[] = await res.json();

    console.log("API Response:", data);

    return data;
};

function App() {
    return (
        <>
            <h2>World on the go.</h2>

            <Suspense fallback={<div>Loading...</div>}>
                <Countries countriesPromise={countriesPromise()} />
            </Suspense>
        </>
    );
}

export default App;
