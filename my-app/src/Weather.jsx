import { useEffect } from "react";
export default function Weather(){
    const apiKey = "6832db79259b3be7ddc7349a2ca01f29";
const zip = "533255";
const country = "in";

const url = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},${country}&appid=${apiKey}&units=metric`;
useEffect(()=>{
    async function weather(){
        const response=await fetch(url);
        if(response.ok){
        const data=await response.json();
        console.log(data)
    console.log(`Location: ${data.name}`);
    console.log(`Zip: ${zip}`);
    console.log(`Country: ${data.sys.country}`);
    console.log(`Temperature: ${data.main.temp}°C`);
    console.log(`Weather: ${data.weather[0].description}`);
        }

    }
    weather();
},[url]);

    return(
        <>
<h1>check console</h1>


        </>
    )

}