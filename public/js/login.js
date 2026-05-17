
const inputNom = document.getElementById("input-nom");
const btnComencar = document.getElementById("btn-comencar");

// Para crear Cokkies
function crearCookie(nom, valor, dies) {
    const data = new Date();
    data.setTime(data.getTime() + (dies * 24 * 60 * 60 * 1000));
    document.cookie = nom + "=" + valor + ";expires=" + data.toUTCString() + ";path=/";
    console.log(document.cookie); 
}

// Para leer Cookies
function llegirCookie(nom) {
    const nomCookie = nom + "=";
    const llistaCookies = document.cookie.split(';');
    for(let i = 0; i < llistaCookies.length; i++) {
        let cookie = llistaCookies[i].trim();
        if (cookie.indexOf(nomCookie) === 0) return cookie.substring(nomCookie.length, cookie.length);
    }
    return "";
}


window.onload = function() {
    if (llegirCookie("penjat_nomUsuari") !== "") {
        window.location.href = "/joc"; // Redirige al tablero
    }
};

// Evento del botón para guardar nombre e ir al juego
btnComencar.addEventListener("click", function() {
    const nomIntroduit = inputNom.value.trim();
    if (nomIntroduit === "") {
        alert("Per favor, escriu el teu nom abans de començar! 😊");
        return;
    }
    
    // Guardamos en la cookie y redirigimos
    crearCookie("penjat_nomUsuari", nomIntroduit, 7);
    window.location.href = "/joc";
});