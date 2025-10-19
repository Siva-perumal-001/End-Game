import characters from "./charactes";

export function randomWord(){
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex].toUpperCase();
}

export function farewell(hero){
    const options = [
        `Farewell, ${hero}`,
        `Adios, ${hero}`,
        `R.I.P, ${hero}`,
        `Farewell, ${hero}`,
        `We'll miss you, ${hero}`,
        `Oh no, not ${hero}`,
        `${hero} bites the dust`,
        `Gone but not forgotten, ${hero}`,
        `The end of ${hero} as we know it`,
        `Off into the sunset, ${hero}`,
        `${hero}, it's been real`,
        `${hero}, your watch is ended`,
        `${hero}, has left the building`
    ];

    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
}