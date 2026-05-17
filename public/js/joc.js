
let errores = 0;
let maxErrors = 7; 
const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");

// Variables para el cronómetro
let tempsSegons = 0;
let intervalCronometre = null;

// Elementos del DOM existentes
const displayNom = document.getElementById("display-nom");
const displayCategoria = document.getElementById("display-categoria");
const maskParaula = document.getElementById("mask-paraula");
const abecedariDiv = document.getElementById("abecedari");
const cronometreOutput = document.getElementById("cronometre");

// Elemento del DOM para la Pista
const btnPista = document.getElementById("btn-pista");

// Elementos del DOM del Modal
const modalFinal = document.getElementById("modal-final");
const modalTitol = document.getElementById("modal-titol");
const modalResposta = document.getElementById("modal-resposta");
const modalImatge = document.getElementById("modal-imatge");
const modalInfo = document.getElementById("modal-info");


let paraulaEncontrada = null;
let paraulaSecreta = "";
let lletresEndevinades = [];

window.addEventListener("DOMContentLoaded", function() {
    configurarEventosInteractivos();

    const nomJugador = llegirCookie("penjat_nomUsuari");
    if (!nomJugador) {
        window.location.href = "/";
        return;
    }
    displayNom.textContent = nomJugador;
    const partidaGuardada = localStorage.getItem("penjat_partida_guardada");
    if (partidaGuardada) {
        carregarPartida(JSON.parse(partidaGuardada));
    } else {
        prepararNovaPartida();
    }
});



function configurarEventosInteractivos() {
    // Botón para solicitar pista de categoría
    if (btnPista) {
        btnPista.addEventListener("click", mostrarPistaCategoria);
    }

    // Botón para cerrar el juego y salir al inicio
    const btnSortir = document.getElementById("btn-sortir");
    if (btnSortir) {
        btnSortir.addEventListener("click", sortir);
    }

    // Botón dentro del modal final para reiniciar la partida
    const btnReiniciar = document.getElementById("btn-reiniciar");
    if (btnReiniciar) {
        btnReiniciar.addEventListener("click", tancarModalITornarAJugar);
    }
}

// Inicia y gestiona el intervalo del cronómetro
function iniciarCronometre() {
    if (intervalCronometre) clearInterval(intervalCronometre);
    intervalCronometre = setInterval(() => {
        tempsSegons++;
        const minuts = Math.floor(tempsSegons / 60).toString().padStart(2, '0');
        const segons = (tempsSegons % 60).toString().padStart(2, '0');
        cronometreOutput.textContent = `${minuts}:${segons}`;
        guardarPartidaActual();
    }, 1000);
}

// Partida Nueva
function prepararNovaPartida() {
    errores = 0;
    tempsSegons = 0;
    cronometreOutput.textContent = "00:00";
    lletresEndevinades = [];
    
    paraulaEncontrada = bancParaules[Math.floor(Math.random() * bancParaules.length)];
    paraulaSecreta = paraulaEncontrada.paraula.toUpperCase();
    
    displayCategoria.textContent = paraulaEncontrada.categoria;
    displayCategoria.style.display = "none";
    if (btnPista) btnPista.style.display = "inline-block";
    
    netejarDibuix();
    dibuixarMascara();
    generarAbecedari();
    iniciarCronometre();
    guardarPartidaActual();
}

// Iserta las letras acertada
function dibuixarMascara() {
    let textMascara = "";
    for (let i = 0; i < paraulaSecreta.length; i++) {
        const lletra = paraulaSecreta[i]; // guarda la letra en una variable
        if (lletresEndevinades.includes(lletra)) {
            textMascara += lletra + " ";
        } else {
            textMascara += "_ ";
        }
    } 
   
    maskParaula.textContent = textMascara.trim();
    
    
}


function generarAbecedari() {
    abecedariDiv.innerHTML = "";
    letras.forEach(lletra => {
        const boto = document.createElement("button");
        boto.textContent = lletra;
        boto.classList.add("boto-lletra");
        
       
        if (lletresEndevinades.includes(lletra)) {
            boto.disabled = true;
            boto.classList.add(paraulaSecreta.includes(lletra) ? "correcte" : "incorrecte");
        }
        
        boto.addEventListener("click", () => processarIntentLletra(lletra, boto));
        abecedariDiv.appendChild(boto);
    });
}

function processarIntentLletra(lletra, boto) {
    if (lletresEndevinades.includes(lletra) || errores >= maxErrors) return;
    
    lletresEndevinades.push(lletra);
    boto.disabled = true;
    
    if (paraulaSecreta.includes(lletra)) {
        boto.classList.add("correcte");
        dibuixarMascara();
        comprovarVictoria();
    } else {
        boto.classList.add("incorrecte");
        errores++;
        if (typeof actualitzarDibuixAhorcado === "function") {
            actualitzarDibuixAhorcado(errores); // Pinta la parte del SVG correspondiente
        }else {
            console.warn("La función actualitzarDibuixAhorcado no está definida.");
        }
        comprovarDerrota();
    }
    guardarPartidaActual();
}

function mostrarPistaCategoria() {
    displayCategoria.style.display = "inline";
    if (btnPista) btnPista.style.display = "none";
    guardarPartidaActual();
}

// Verifica 
function comprovarVictoria() {
    const paraulaNeta = maskParaula.textContent.replace(/ /g, "");
    if (paraulaNeta === paraulaSecreta) {
        clearInterval(intervalCronometre);
        localStorage.removeItem("penjat_partida_guardada"); 
        
        const nomJugador = llegirCookie("penjat_nomUsuari");
        desarPuntuacioRanking(paraulaSecreta, nomJugador, errores, tempsSegons);
        
        setTimeout(() => {
            modalTitol.textContent = "🎉 Enhorabona! Has guanyat! 🎉";
            modalTitol.style.color = "#4caf50";
            const minuts = Math.floor(tempsSegons / 60).toString().padStart(2, '0');
            const segons = (tempsSegons % 60).toString().padStart(2, '0');
            
            modalResposta.textContent = `La paraula era: ${paraulaSecreta} (Temps: ${minuts}:${segons} | Errors: ${errores})`;
            modalInfo.textContent = paraulaEncontrada.info;
            modalImatge.src = "/img/" + paraulaEncontrada.Image;
            modalFinal.style.display = "flex";
        }, 100);
    }
}

// Verifica 
function comprovarDerrota() {
    if (errores >= maxErrors) {
        clearInterval(intervalCronometre); 
        localStorage.removeItem("penjat_partida_guardada");

        setTimeout(() => {
            modalTitol.textContent = "Oh no! Has perdut! 😢";
            modalTitol.style.color = "#e53935"; 
            modalResposta.textContent = "La paraula era: " + paraulaSecreta;
            modalInfo.textContent = paraulaEncontrada.info;
            modalImatge.src = "/img/" + paraulaEncontrada.Image;
            modalFinal.style.display = "flex";
        }, 100);
    }
}

// Guardar la puntuación 
function desarPuntuacioRanking(paraula, nom, errors, temps) {
    let rankings = JSON.parse(localStorage.getItem("penjat_rankings")) || {};
    if (!rankings[paraula]) {
        rankings[paraula] = [];
    }
    
    rankings[paraula].push({ nom: nom, errors: errors, temps: temps });
    

    rankings[paraula].sort((a, b) => {
        if (a.errors !== b.errors) return a.errors - b.errors;
        return a.temps - b.temps;
    });
    
    
    rankings[paraula] = rankings[paraula].slice(0, 3);
    localStorage.setItem("penjat_rankings", JSON.stringify(rankings));
}


function guardarPartidaActual() {
    if (errores >= maxErrors || (paraulaSecreta && maskParaula.textContent.replace(/ /g, "") === paraulaSecreta)) return;
    
    const dadesPartida = {
        paraulaEncontrada: paraulaEncontrada,
        errores: errores,
        tempsSegons: tempsSegons,
        lletresEndevinades: lletresEndevinades,
        pistaMostrada: displayCategoria.style.display === "inline"
    };
    localStorage.setItem("penjat_partida_guardada", JSON.stringify(dadesPartida));
}


function carregarPartida(dades) {
    paraulaEncontrada = dades.paraulaEncontrada;
    paraulaSecreta = paraulaEncontrada.paraula.toUpperCase();
    errores = dades.errores;
    tempsSegons = dades.tempsSegons;
    lletresEndevinades = dades.lletresEndevinades;
    
    displayCategoria.textContent = paraulaEncontrada.categoria;
    if (dades.pistaMostrada) {
        displayCategoria.style.display = "inline";
        if (btnPista) btnPista.style.display = "none";
    } else {
        displayCategoria.style.display = "none";
        if (btnPista) btnPista.style.display = "inline-block";
    }
    
    if (typeof netejarDibuix === "function") netejarDibuix();
    for (let i = 1; i <= errores; i++) {
        if (typeof actualitzarDibuixAhorcado === "function") {
            actualitzarDibuixAhorcado(i);
        }
    }
    
    dibuixarMascara();
    generarAbecedari();
    iniciarCronometre();
}


function tancarModalITornarAJugar() {
    modalFinal.style.display = "none";
    prepararNovaPartida();
}


function sortir() {
    clearInterval(intervalCronometre);
    document.cookie = "penjat_nomUsuari=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    localStorage.removeItem("penjat_partida_guardada");
    window.location.href = "/";
}


function llegirCookie(nom) {
    const nomCookie = nom + "=";
    const llistaCookies = document.cookie.split(';');
    for(let i = 0; i < llistaCookies.length; i++) {
        let cookie = llistaCookies[i].trim();
        if (cookie.indexOf(nomCookie) === 0) return cookie.substring(nomCookie.length, cookie.length);
    }
    return "";
}