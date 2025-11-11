function getPosition() {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
    });
}

async function showLocation() {
    const output = document.getElementById("output");
    try{
        const position = await getPosition();
        const latitude = position.coords.latitude.toFixed(5);
        const longitude = position.coords.longtitude.toFixed(5);

        const maplink = `https://www.google.com/maps?q=${latitude},${longitude}`;
        output.innerHTML = `
            Широта: ${latitude}<br>
            Долгота: ${longitude}<br>
            <a href="${maplink}" target="_blank">Открыть в Google Maps</a>>
        `;
    }
    catch (error){
        output.textContent = "Не удалось найти координаты: " + error.message;
    }
}

document.getElementById("getLocation").addEventListener("click", showLocation);