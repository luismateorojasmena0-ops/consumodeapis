async function buscarClima(){

const ciudad = document.getElementById("ciudad").value;

const apiKey = "a81e8475cc67d786f1d9361186800d3a";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

const respuesta = await fetch(url);

const datos = await respuesta.json();

document.getElementById("resultado").innerHTML = `
<h2>${datos.name}</h2>
<p>Temperatura: ${datos.main.temp} °C</p>
<p>Clima: ${datos.weather[0].description}</p>
`;

}