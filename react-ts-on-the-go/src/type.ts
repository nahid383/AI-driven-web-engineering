
export interface CountryType {
    name: {
        common: string;
        official: string;
    };
    cca3: string;
    capital: {
        capital: string[];
    };
    region: {
        region: string;
    };
    population: {
        population: number;
    };
    flags: {
        flags: {
            png: string;
            svg: string;
            alt: string;
        };
    };
}
