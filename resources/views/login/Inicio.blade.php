<!DOCTYPE html>
<html lang="ca">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Benvingut al Penjat</title>
    <link rel="stylesheet" href="{{ asset('css/login.css') }}">
</head>
<body>

    <div id="pantalla-inici">
        <h1>🌍 La Volta al Món: El Penjat</h1>
        <p style="margin-bottom: 15px; color: #555;">Hola! Com et dius?</p>
        <input type="text" id="input-nom" placeholder="Escriu el teu nom aquí...">
        <br>
        <button id="btn-comencar">Començar Joc</button>
<div style="margin-top: 15px; text-align: center;">
    <button type="button" onclick="window.location.href='{{ route('ranking') }}'" style="background-color: #ff9800; color: white; padding: 11px 22px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 14px; transition: background 0.3s;">
        🏆 Veure Rànquing Global
    </button>
</div>
    </div>

    <script src="{{ asset('js/login.js') }}"></script>
    <script src="{{ asset('js/ranking.js') }}"></script>
   
</body>
</html>