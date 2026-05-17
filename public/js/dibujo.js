// public/js/dibuix.js

/**
 * Posa la opacitat de totes les peces del dibuix a 0 de nou (Invisible)
 */
function netejarDibuix() {
    try {
        const svgObject = document.getElementById("svg-penjat");
        if (svgObject && svgObject.contentDocument) {
            const svgDoc = svgObject.contentDocument;
            const peces = svgDoc.querySelectorAll(".peça-penjat");
            peces.forEach(peça => {
                peça.style.opacity = "0";
            });
        }
    } catch (e) {
        console.log("El SVG encara s'està carregant o hi ha un problema de ruta.");
    }
}

/**
 * Modifica els estils del fitxer SVG extern per mostrar les línies de l'error actual
 * @param {number} numError - El número d'error actual del jugador (1 a 7)
 */
function actualitzarDibuixAhorcado(numError) {
    try {
        const svgObject = document.getElementById("svg-penjat");
        if (svgObject && svgObject.contentDocument) {
            const svgDoc = svgObject.contentDocument;
            const peçaAsols = svgDoc.getElementById("error-" + numError);
            if (peçaAsols) {
                peçaAsols.style.opacity = "1"; 
            }
        }
    } catch (e) {
        console.error("No s'ha pogut modificar el dibuix SVG: ", e);
    }
}