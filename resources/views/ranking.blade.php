<!DOCTYPE html>
<html lang="ca">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rànquing de Exploradors</title>
    <link rel="stylesheet" href="{{ asset('css/ranking.css') }}">
</head>
<body>

    <div class="contenidor-ranking">
        <h1>🏆 Rànquing d'Exploradors</h1>
        
        <div class="pestanyes">
   <button class="btn-pestanya activa" data-id="animales">Animales del viaje 🦒</button>
    <button class="btn-pestanya" data-id="lugares">Lugares famosos 🏛️</button>
    <button class="btn-pestanya" data-id="herramientas">Herramientas de viaje 🎒</button>
</div>

<div id="ranking-dinamic" class="llista-puntuacions"></div>

        <button type="button" class="btn-tornar" onclick="navegarALogin('{{ route('login') }}')">⬅️ Tornar a l'Inici</button>
    </div>

    <script src="{{ asset('js/palabras.js') }}"></script>
    <script src="{{ asset('js/ranking.js') }}"></script>
</body>
</html>