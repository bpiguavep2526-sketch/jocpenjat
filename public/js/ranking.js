
let categoriaActual = "Animales del viaje 🦒";

window.addEventListener("DOMContentLoaded", function() {
    configurarEventosPestanyes();
    renderitzarRanking();
});


function configurarEventosPestanyes() {
    const botons = document.querySelectorAll(".btn-pestanya");
    
    botons.forEach(btn => {
        btn.addEventListener("click", function() {
           
            const idBoto = btn.getAttribute("data-id") || btn.id || btn.textContent.trim().toLowerCase();
            
            
            if (idBoto === 'animales' || idBoto === 'animals' || idBoto.includes('anim')) {
                categoriaActual = "Animales del viaje 🦒";
            } else if (idBoto === 'lugares' || idBoto === 'llocs' || idBoto.includes('lug')) {
                categoriaActual = "Lugares famosos 🏛️";
            } else if (idBoto === 'herramientas' || idBoto === 'eines' || idBoto.includes('herr')) {
                categoriaActual = "Herramientas de viaje 🎒";
            }
            
          
            botons.forEach(b => b.classList.remove("activa"));
            btn.classList.add("activa");

            
            renderitzarRanking();
        });
    });
}

function renderitzarRanking() {
    const contenidorRanking = document.getElementById("ranking-dinamic") || document.getElementById("ranking-global");
    if (!contenidorRanking) return;

    
    contenidorRanking.innerHTML = "";

    
    const rankings = JSON.parse(localStorage.getItem("penjat_rankings")) || {};
    
    
    const paraulesFiltrades = Object.keys(rankings).filter(paraulaClau => {
      
        const dadesParaula = bancParaules.find(p => p.paraula.toUpperCase() === paraulaClau.toUpperCase());
        return dadesParaula && dadesParaula.categoria === categoriaActual;
    });

    
    if (paraulesFiltrades.length === 0) {
        const mensajeVacio = document.createElement("p");
        mensajeVacio.textContent = `Encara no hi ha puntuacions en la categoria: ${categoriaActual}. 🚀`;
        mensajeVacio.style.color = "#666";
        mensajeVacio.style.fontStyle = "italic";
        mensajeVacio.style.textAlign = "center";
        mensajeVacio.style.marginTop = "20px";
        
        contenidorRanking.append(mensajeVacio);
        return;
    }
    paraulesFiltrades.forEach(paraula => {
        const divTargeta = document.createElement("div");
        divTargeta.style.background = "#f9f9f9";
        divTargeta.style.border = "1px solid #ddd";
        divTargeta.style.borderRadius = "8px";
        divTargeta.style.padding = "12px";
        divTargeta.style.marginBottom = "15px";
        divTargeta.style.textAlign = "left";

        const h3 = document.createElement("h3");
        h3.textContent = `Paraula: ${paraula}`;
        h3.style.marginTop = "0";
        h3.style.color = "#333";
        h3.style.borderBottom = "2px solid #ff9800";
        h3.style.paddingBottom = "4px";
        h3.style.display = "inline-block";

        divTargeta.append(h3);

        const ol = document.createElement("ol");
        ol.style.margin = "8px 0 0 20px";
        ol.style.padding = "0";
        ol.style.fontSize = "14px";

        rankings[paraula].forEach((jugador, index) => {
            const minuts = Math.floor(jugador.temps / 60).toString().padStart(2, '0');
            const segons = (jugador.temps % 60).toString().padStart(2, '0');
            const medalla = index === 0 ? "🥇 " : index === 1 ? "🥈 " : "🥉 ";

            const li = document.createElement("li");
            li.style.marginBottom = "4px";
            li.style.color = "#555";
            
            li.innerHTML = `<strong>${medalla}${jugador.nom}</strong> — Errors: <span style="color: #e53935; font-weight:bold;">${jugador.errors}</span> | Temps: <span>${minuts}:${segons}</span>`;
            ol.append(li);
        });

        divTargeta.append(ol);
        contenidorRanking.append(divTargeta);
    });
}