<!DOCTYPE html>
<html lang="ca">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tauler del Joc</title>
    <link rel="stylesheet" href="{{ asset('css/joc.css') }}">
</head>
<body>

    <div id="pantalla-joc">
        <header>
    <p>Explorador/a: <strong id="display-nom"></strong></p>
    <p>
        Categoria: 
       <button id="btn-pista" style="background: #ff9800; color: white; border: none; padding: 4px 10px; border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold;">🔍 Demanar Pista</button>
        <strong id="display-categoria" style="display: none;"></strong>
    </p>
    <p>Temps: <output id="cronometre">00:00</output></p>
</header>>

        <div id="contenidor-dibuix" style="text-align: center; margin: 20px 0; display: block;">
            <object id="svg-penjat" type="image/svg+xml" data="{{ asset('img/penjat.svg') }}" width="200" height="250"></object>
        </div>

        <div id="mask-paraula" style="font-size: 24px; font-weight: bold; margin: 20px 0; text-align: center;"></div>
        
        <div id="abecedari" style="margin: 20px 0; text-align: center;"></div>
        
        <br>
        <button id="btn-sortir" style="background:#e53935; color:white; border:none; padding:8px 15px; border-radius:8px; cursor:pointer;">Sortir / Canviar de Nom</button>
    </div>

    <div id="modal-final" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); justify-content: center; align-items: center; z-index: 1000;">
        <div style="background: white; padding: 25px; border-radius: 15px; max-width: 400px; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.3); margin: 20px;">
            <h2 id="modal-titol" style="margin-top: 0; font-size: 24px;"></h2>
            <p id="modal-resposta" style="font-weight: bold; color: #555; margin: 5px 0;"></p>
            
            <img id="modal-imatge" src="" alt="Educativa" style="width: 100%; max-height: 200px; object-fit: cover; border-radius: 10px; margin: 15px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            
            <p id="modal-info" style="font-size: 16px; color: #333; line-height: 1.4; margin-bottom: 20px;"></p>
            <button id="btn-reiniciar" style="background: #4CAF50; color: white; border: none; padding: 12px 25px; font-size: 16px; font-weight: bold; border-radius: 8px; cursor: pointer; width: 100%;">Tornar a Jugar 🔄</button>
        </div>
    </div>
    <script src="{{ asset('js/palabras.js') }}"></script>
    <script src="{{ asset('js/dibujo.js') }}"></script>
    <script src="{{ asset('js/joc.js') }}"></script>
</body>
</html>