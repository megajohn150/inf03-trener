<?php
// Router wbudowanego serwera PHP: każde żądanie (strona, pliki, praca/*.php) musi przyjść pod znany adres.
// Nagłówek Host chroni przed DNS rebinding: obca strona nie podszyje się pod 127.0.0.1.
// Na serwerze w sieci INF03_HOSTY dopisuje jego adresy (host:port, po przecinku).
$port = $_SERVER['SERVER_PORT'];
$hosty = array_merge(["127.0.0.1:$port", "localhost:$port"], array_filter(explode(',', getenv('INF03_HOSTY') ?: '')));
if (!in_array($_SERVER['HTTP_HOST'] ?? '', $hosty, true)) {
    http_response_code(403);
    exit;
}
if (!getenv('INF03_HOSTY')) return false; // na Macu: dalej zwykła obsługa, plik statyczny albo skrypt PHP

// Serwer w sieci: arkusze z praca/ zostają na Macu, bo wykonują się bez piaskownicy.
$sciezka = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '');
if (str_starts_with($sciezka, '/praca/')) {
    http_response_code(404);
    exit;
}
if ($sciezka === '/favicon.png') return false; // ikona także przed zalogowaniem, inaczej zakładki zostają bez niej
// Hasło z pliku dane/haslo (poza repo); po poprawnym wpisaniu przeglądarka trzyma ciasteczko przez rok.
$haslo = trim((string) @file_get_contents(__DIR__ . '/dane/haslo'));
if ($haslo === '') { http_response_code(503); exit('Brak pliku dane/haslo na serwerze.'); }
$klucz = hash('sha256', "inf03:$haslo");
if (hash_equals($klucz, $_COOKIE['inf03'] ?? '')) return false;
$blad = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['haslo'])) {
    if (hash_equals($haslo, (string) $_POST['haslo'])) {
        setcookie('inf03', $klucz, ['expires' => time() + 365 * 86400, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
        header('Location: ' . $_SERVER['REQUEST_URI'], true, 303);
        exit;
    }
    sleep(1); // spowalnia zgadywanie
    $blad = true;
}
http_response_code(401);
header('Content-Type: text/html; charset=utf-8');
?><!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>INF.03 – trener</title><link rel="icon" type="image/png" href="/favicon.png?v=2">
<style>body{font:18px system-ui,sans-serif;background:#f4f1ea;color:#222;display:grid;place-items:center;min-height:90vh;margin:0}
form{display:grid;gap:12px;width:min(320px,90vw)}input,button{font:inherit;padding:12px;border:2px solid #222;border-radius:8px}button{background:#222;color:#fff}</style></head>
<body><form method="post"><h1 style="margin:0">INF.03 – trener</h1>
<label for="h">Hasło</label><input id="h" name="haslo" type="password" autocomplete="current-password" autofocus required>
<?php if ($blad): ?><p role="alert" style="margin:0;color:#a00">Złe hasło.</p><?php endif ?>
<button>Wejdź</button></form></body></html>
