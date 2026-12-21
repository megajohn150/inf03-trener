const PORADNIKI = [
{ id: 'egzamin', tytul: 'Egzamin praktyczny krok po kroku', opis: 'Plan na 150 minut i lista rzeczy, o których łatwo zapomnieć.', tresc: `
<h3>Plan czasu</h3>
<table><tr><th>0–10 min</th><td>Przeczytaj cały arkusz. Zaznacz nazwy plików, folderów, kolory i wymiary.</td></tr>
<tr><th>10–30 min</th><td>Baza: import w phpMyAdmin, zapytania, zrzuty ekranu, plik kwerendy.txt.</td></tr>
<tr><th>30–40 min</th><td>Grafika: skalowanie, format, nazwa pliku.</td></tr>
<tr><th>40–80 min</th><td>HTML: struktura, bloki, treść, formularze.</td></tr>
<tr><th>80–105 min</th><td>CSS: kolory, wymiary, układ, media query.</td></tr>
<tr><th>105–140 min</th><td>Skrypty PHP lub JS.</td></tr>
<tr><th>140–150 min</th><td>Kontrola: nazwy plików, działanie w przeglądarce, przeglądarka.txt, zapis wszystkich plików.</td></tr></table>
<h3>Łatwe punkty, które ludzie tracą</h3>
<ul><li>Zrzut musi pokazywać <b>cały ekran z paskiem zadań</b>, nie wykadrowany fragment.</li>
<li>Słowo „jedynie” w zapytaniu: wybierz dokładnie te kolumny, bez <code>*</code>.</li>
<li>Nazwy plików i folderów dokładnie jak w treści (także wielkość liter i rozszerzenie).</li>
<li>Deklaracja <code>&lt;!DOCTYPE html&gt;</code>, <code>lang="pl"</code>, <code>meta charset</code>, tytuł.</li>
<li>Style tylko w zewnętrznym pliku, jeśli arkusz tak mówi (bez atrybutu <code>style</code>).</li>
<li>Formatowanie przez klasę, gdy arkusz mówi o klasie: użycie id bywa liczone jako błąd.</li>
<li>Ostatnią operacją na bazie jest jej zamknięcie (<code>mysqli_close</code>).</li>
<li>Nazwy zmiennych po polsku lub angielsku i zgodne z przeznaczeniem.</li>
<li>Jeśli PHP nie działa, egzaminator sprawdza kod źródłowy, więc nawet niedokończony skrypt może dać punkty.</li></ul>
<h3>Gdy coś nie działa</h3>
<ul><li>Pusta strona PHP: szukaj brakującego średnika lub nawiasu; włącz wyświetlanie błędów.</li>
<li>Błąd połączenia: nazwa bazy taka jak w phpMyAdmin, użytkownik <code>root</code>, puste hasło.</li>
<li>Style nie działają: sprawdź ścieżkę w <code>link href</code> i odśwież stronę z pominięciem pamięci podręcznej.</li>
<li>Skrypt JS nie działa: otwórz konsolę (F12) i przeczytaj pierwszy czerwony błąd.</li></ul>` },
{ id: 'grafika', tytul: 'Grafika w GIMP', opis: 'Skalowanie, kadrowanie, zmiana formatu i przezroczystość.', tresc: `
<p>Na egzaminie zwykle trzeba przeskalować obraz z zachowaniem proporcji, czasem przyciąć go lub zmienić format.</p>
<h3>Skalowanie</h3><ol><li><b>Obraz → Skaluj obraz…</b></li><li>Upewnij się, że łańcuch przy szerokości i wysokości jest <b>połączony</b> (zachowanie proporcji).</li><li>Wpisz szerokość w pikselach, wysokość policzy się sama.</li><li><b>Skaluj</b>.</li></ol>
<p>Kontrola: 1200 × 800 skalowane do szerokości 300 daje 300 × 200 (dzielisz obie liczby przez 4).</p>
<h3>Zapis w innym formacie</h3><ol><li><b>Plik → Wyeksportuj jako…</b> (Zapisz jako tworzy tylko plik .xcf GIMP-a).</li><li>Wpisz nazwę z rozszerzeniem, np. <code>logo.png</code>.</li><li>Dla JPEG ustaw jakość, np. 80–90.</li></ol>
<h3>Kadrowanie</h3><p>Narzędzie <b>Kadrowanie</b> (Shift+C): zaznacz obszar, wpisz pozycję i rozmiar w opcjach narzędzia, zatwierdź Enterem.</p>
<h3>Przezroczystość</h3><p><b>Warstwa → Przezroczystość → Dodaj kanał alfa</b>, zaznacz tło (różdżka), Delete, eksport do PNG. JPEG nie zapisze przezroczystości.</p>
<h3>Inne częste polecenia</h3><ul><li>Obrót: <b>Obraz → Przekształć → Obróć o 90°</b>.</li><li>Odcienie szarości: <b>Kolory → Desaturacja</b>.</li><li>Rozmiar płótna (bez skalowania): <b>Obraz → Rozmiar płótna</b>.</li></ul>` },
{ id: 'phpmyadmin', tytul: 'phpMyAdmin i zrzuty ekranu', opis: 'Import bazy, wykonywanie zapytań i dokumentowanie wyników.', tresc: `
<h3>Import bazy</h3><ol><li>Wejdź na <code>http://localhost/phpmyadmin</code>.</li><li>Utwórz bazę: <b>Nowa</b>, wpisz nazwę z arkusza, metoda porównywania napisów <code>utf8mb4_polish_ci</code> (lub domyślna), <b>Utwórz</b>.</li><li>Wybierz bazę po lewej, karta <b>Import</b>, wybierz plik .sql, <b>Importuj</b>.</li><li>Zrób zrzut całego ekranu pokazujący komunikat o powodzeniu i tabele bazy.</li></ol>
<h3>Zapytania</h3><ol><li>Wybierz bazę, karta <b>SQL</b>, wpisz zapytanie, <b>Wykonaj</b>.</li><li>Zrzut całego ekranu z zapytaniem i wynikiem (cały ekran z paskiem zadań).</li><li>Skopiuj zapytanie do <code>kwerendy.txt</code> (lub nazwy z arkusza); każde zakończ średnikiem.</li></ol>
<h3>Zrzut ekranu</h3><ul><li>Windows: klawisz <b>PrtSc</b>, potem wklej w Paint i zapisz jako PNG lub JPG. <b>Win+Shift+S</b> wycina tylko fragment, więc na egzaminie lepiej PrtSc.</li><li>macOS (do ćwiczeń): <b>Cmd+Shift+3</b> zapisuje cały ekran.</li></ul>
<h3>Użytkownicy i uprawnienia</h3><p>Karta <b>Konta użytkowników</b> → <b>Dodaj konto użytkownika</b>, albo w SQL: <code>CREATE USER</code>, <code>GRANT</code>, <code>REVOKE</code>. Zapytania o uprawnienia sprawdzisz przez <code>SHOW GRANTS FOR</code>.</p>
<h3>Eksport (kopia)</h3><p>Karta <b>Eksport</b> → metoda szybka, format SQL → <b>Eksportuj</b>. To samo z wiersza poleceń: <code>mysqldump -u root nazwa_bazy &gt; kopia.sql</code>.</p>` },
{ id: 'sciaga', tytul: 'Ściąga: wzorce skryptów', opis: 'Szkielety HTML, PHP, JS, CSS i kwerend, które pojawiają się w niemal każdym arkuszu.', tresc: `
<h3>PHP: lista z bazy</h3><pre>&lt;?php
$polaczenie = mysqli_connect('localhost', 'root', '', 'baza');
$wynik = mysqli_query($polaczenie, 'SELECT nazwa, cena FROM produkty');
while ($wiersz = mysqli_fetch_assoc($wynik)) {
    echo "&lt;li&gt;{$wiersz['nazwa']} – {$wiersz['cena']} zł&lt;/li&gt;";
}
mysqli_close($polaczenie);
?&gt;</pre>
<h3>PHP: formularz zapisujący do bazy</h3><pre>&lt;?php
$polaczenie = mysqli_connect('localhost', 'root', '', 'baza');
if (!empty($_POST['nazwa'])) {
    $nazwa = $_POST['nazwa'];
    mysqli_query($polaczenie, "INSERT INTO produkty (nazwa) VALUES ('$nazwa')");
}
mysqli_close($polaczenie);
?&gt;</pre>
<h3>JS: obliczenie po kliknięciu</h3><pre>&lt;button onclick="oblicz()"&gt;Oblicz&lt;/button&gt;
&lt;script&gt;
function oblicz() {
  const ilosc = Number(document.getElementById('ilosc').value);
  let koszt = ilosc * 12;
  if (document.getElementById('dostawa').checked) koszt += 10;
  document.getElementById('wynik').innerHTML = 'Koszt: ' + koszt + ' zł';
}
&lt;/script&gt;</pre>
<h3>CSS: trzy kolumny i wersja wąska</h3><pre>.kontener { display: flex; }
#lewy, #prawy { width: 25%; } #srodek { width: 50%; }
@media (max-width: 800px) {
  .kontener { display: block; }
  #lewy, #srodek, #prawy { width: 100%; }
}</pre>
<h3>HTML: szkielet strony z arkusza</h3><pre>&lt;!DOCTYPE html&gt;
&lt;html lang="pl"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Tytuł z arkusza&lt;/title&gt;
  &lt;link rel="stylesheet" href="styl.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;&lt;h1&gt;Baner&lt;/h1&gt;&lt;/header&gt;
  &lt;div id="lewy"&gt;…&lt;/div&gt;
  &lt;main id="prawy"&gt;…&lt;/main&gt;
  &lt;footer&gt;Stronę wykonał: numer zdającego&lt;/footer&gt;
  &lt;script src="skrypt.js"&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<p>Nazwy plików, id i klasy przepisuj z arkusza co do znaku. Za literówkę w nazwie pliku traci się punkty za całą część.</p>
<h3>PHP: tabela z bazy i komunikat, gdy brak wyników</h3><pre>&lt;?php
$polaczenie = mysqli_connect('localhost', 'root', '', 'baza');
$wynik = mysqli_query($polaczenie, "SELECT imie, nazwisko, klasa FROM uczniowie WHERE klasa = '3A'");
if (mysqli_num_rows($wynik) == 0) {
    echo "&lt;p&gt;Brak uczniów&lt;/p&gt;";
} else {
    echo "&lt;table&gt;&lt;tr&gt;&lt;th&gt;Imię&lt;/th&gt;&lt;th&gt;Nazwisko&lt;/th&gt;&lt;/tr&gt;";
    while ($w = mysqli_fetch_assoc($wynik)) {
        echo "&lt;tr&gt;&lt;td&gt;{$w['imie']}&lt;/td&gt;&lt;td&gt;{$w['nazwisko']}&lt;/td&gt;&lt;/tr&gt;";
    }
    echo "&lt;/table&gt;";
}
mysqli_close($polaczenie);
?&gt;</pre>
<h3>PHP: jedna liczba z bazy (COUNT, AVG)</h3><pre>&lt;?php
$wynik = mysqli_query($polaczenie, "SELECT COUNT(*) AS ile FROM uczniowie");
$w = mysqli_fetch_assoc($wynik);
echo "Liczba uczniów: " . $w['ile'];
?&gt;</pre>
<h3>PHP: obraz i odnośnik z danych w bazie</h3><pre>echo "&lt;img src='{$w['plik']}' alt='{$w['opis']}'&gt;";
echo "&lt;a href='szczegoly.php?id={$w['id']}'&gt;{$w['nazwa']}&lt;/a&gt;";</pre>
<h3>PHP: formularz obsłużony na tej samej stronie</h3><pre>&lt;form action="index.php" method="post"&gt;
  &lt;input type="text" name="nazwisko"&gt;
  &lt;input type="number" name="wiek"&gt;
  &lt;button type="submit" name="dodaj"&gt;Dodaj&lt;/button&gt;
&lt;/form&gt;
&lt;?php
if (isset($_POST['dodaj']) &amp;&amp; !empty($_POST['nazwisko'])) {
    $n = $_POST['nazwisko'];
    $wiek = (int) $_POST['wiek'];
    mysqli_query($polaczenie, "INSERT INTO osoby (nazwisko, wiek) VALUES ('$n', $wiek)");
    echo "Dodano: $n";
}
?&gt;</pre>
<h3>JS: pokaż i ukryj blok</h3><pre>function przelacz() {
  const blok = document.getElementById('opis');
  blok.style.display = blok.style.display === 'none' ? 'block' : 'none';
}</pre>
<h3>JS: sprawdzenie formularza przed wysłaniem</h3><pre>&lt;form onsubmit="return sprawdz()"&gt;…&lt;/form&gt;
function sprawdz() {
  const email = document.getElementById('email').value;
  if (email === '' || !email.includes('@')) {
    document.getElementById('blad').innerHTML = 'Podaj poprawny e-mail';
    return false; // formularz nie zostanie wysłany
  }
  return true;
}</pre>
<h3>JS: wybrana opcja z radio, select i checkbox</h3><pre>const rozmiar = document.querySelector('input[name="rozmiar"]:checked').value;
const kolor = document.getElementById('kolor').value;   // &lt;select id="kolor"&gt;
const zgoda = document.getElementById('zgoda').checked; // true albo false</pre>
<h3>JS: galeria z przyciskami Poprzedni i Następny</h3><pre>const zdjecia = ['obraz1.jpg', 'obraz2.jpg', 'obraz3.jpg'];
let nr = 0;
function nastepny() {
  nr = (nr + 1) % zdjecia.length;
  document.getElementById('foto').src = zdjecia[nr];
}
function poprzedni() {
  nr = (nr - 1 + zdjecia.length) % zdjecia.length;
  document.getElementById('foto').src = zdjecia[nr];
}</pre>
<h3>JS: lista generowana pętlą</h3><pre>let html = '';
for (let i = 1; i &lt;= 10; i++) html += '&lt;li&gt;' + i + ' × 7 = ' + i * 7 + '&lt;/li&gt;';
document.getElementById('lista').innerHTML = html;</pre>
<h3>CSS: układ na float (częsty w arkuszach CKE)</h3><pre>#lewy  { float: left; width: 30%; }
#prawy { float: left; width: 70%; }
footer { clear: both; }</pre>
<h3>CSS: deklaracje, które padają w prawie każdym arkuszu</h3><pre>body { font-family: Helvetica, sans-serif; background-color: #EEEEEE; }
header { text-align: center; padding: 20px; }
img { border-radius: 10px; box-shadow: 5px 5px 10px DimGray; }
a:hover { color: red; }
table { border-collapse: collapse; }
td, th { border: 1px solid black; padding: 5px; }
li:hover { background-color: Teal; }
.ukryty { display: none; }</pre>
<h3>SQL: kwerendy z arkuszy</h3><pre>SELECT nazwa, cena FROM produkty WHERE cena &lt; 100 ORDER BY cena DESC LIMIT 3;
SELECT p.nazwa, k.nazwa FROM produkty p JOIN kategorie k ON p.kategoria_id = k.id;
SELECT kategoria_id, COUNT(*) AS ile, AVG(cena) FROM produkty GROUP BY kategoria_id;
INSERT INTO produkty (nazwa, cena) VALUES ('Mysz', 49.99);
UPDATE produkty SET cena = cena * 1.1 WHERE kategoria_id = 2;
DELETE FROM produkty WHERE ilosc = 0;
ALTER TABLE produkty ADD opis TEXT;
CREATE USER 'jan'@'localhost' IDENTIFIED BY 'haslo';
GRANT SELECT, INSERT ON sklep.produkty TO 'jan'@'localhost';</pre>
<p>Każdą kwerendę wykonaj w phpMyAdmin i zrób zrzut wyniku. Do pliku kwerendy.txt wklej treść zapytań w kolejności z arkusza.</p>` },
{ id: 'teoria', tytul: 'Teoria w pigułce', opis: 'Tabele do części pisemnej: liczby, porty, licencje, formaty, SQL, HTTP i bezpieczeństwo.', tresc: `
<p>Fakty, które w części pisemnej wracają w różnych wersjach. Każdy z nich ćwiczysz też w pytaniach ABCD.</p>
<h3>Systemy liczbowe</h3>
<table><tr><th>Dziesiętnie</th><th>Binarnie</th><th>Szesnastkowo</th></tr>
<tr><td>10</td><td>1010</td><td>A</td></tr><tr><td>15</td><td>1111</td><td>F</td></tr><tr><td>16</td><td>1 0000</td><td>10</td></tr>
<tr><td>100</td><td>110 0100</td><td>64</td></tr><tr><td>255</td><td>1111 1111</td><td>FF</td></tr></table>
<p>Binarnie na szesnastkowo: grupy po 4 bity od prawej. Na dziesiętnie: sumuj potęgi dwójki (128, 64, 32, 16, 8, 4, 2, 1). 1 bajt = 8 bitów, 1 KiB = 1024 B, 1 MiB = 1024 KiB.</p>
<h3>Porty i protokoły</h3>
<table><tr><th>Usługa</th><th>Port</th><th>Do czego</th></tr>
<tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>strony WWW, HTTPS szyfrowane TLS</td></tr>
<tr><td>FTP</td><td>21 (dane 20)</td><td>przesyłanie plików, bez szyfrowania</td></tr>
<tr><td>SSH / SFTP</td><td>22</td><td>zdalny terminal, szyfrowane przesyłanie plików</td></tr>
<tr><td>SMTP</td><td>25</td><td>wysyłanie poczty</td></tr>
<tr><td>POP3 / IMAP</td><td>110 / 143</td><td>odbieranie poczty (IMAP trzyma pocztę na serwerze)</td></tr>
<tr><td>DNS</td><td>53</td><td>nazwa domeny na adres IP</td></tr>
<tr><td>MySQL / MariaDB</td><td>3306</td><td>serwer baz danych</td></tr></table>
<p>DHCP przydziela adresy IP. IPv4 ma 32 bity, IPv6 128 bitów. 127.0.0.1 (localhost) to ten sam komputer.</p>
<h3>Licencje</h3>
<table><tr><th>Licencja</th><th>Co wolno</th></tr>
<tr><td>GNU GPL</td><td>używać, zmieniać i rozpowszechniać z kodem; zmiany na tej samej licencji (copyleft)</td></tr>
<tr><td>freeware</td><td>używać za darmo bez limitu czasu, zwykle bez kodu</td></tr>
<tr><td>shareware / trial</td><td>używać za darmo przez pewien czas lub z ograniczeniami</td></tr>
<tr><td>adware</td><td>darmowy w zamian za reklamy</td></tr>
<tr><td>OEM</td><td>tylko z komputerem, z którym kupiono</td></tr>
<tr><td>public domain</td><td>wszystko, prawa majątkowe wygasły</td></tr>
<tr><td>CC BY / NC / ND / SA</td><td>podaj autora / tylko niekomercyjnie / bez przeróbek / przeróbki na tej samej licencji</td></tr></table>
<p>Prawa osobiste (autorstwo) nie wygasają. Majątkowe trwają 70 lat od śmierci twórcy.</p>
<h3>Grafika i multimedia</h3>
<table><tr><th>Format</th><th>Cechy</th></tr>
<tr><td>JPEG</td><td>rastrowy, kompresja stratna, bez przezroczystości, zdjęcia</td></tr>
<tr><td>PNG</td><td>rastrowy, bezstratny, kanał alfa</td></tr>
<tr><td>GIF</td><td>do 256 kolorów, animacja, przezroczystość bez półprzezroczystości</td></tr>
<tr><td>SVG</td><td>wektorowy, oparty na XML, skaluje się bez strat</td></tr>
<tr><td>WebP</td><td>nowoczesny format WWW, stratny i bezstratny, alfa</td></tr>
<tr><td>BMP / TIFF</td><td>duże pliki bez strat; TIFF w poligrafii</td></tr>
<tr><td>XCF / PSD</td><td>pliki robocze z warstwami (GIMP / Photoshop)</td></tr>
<tr><td>MP3, AAC / FLAC, WAV</td><td>dźwięk stratny / bezstratny lub nieskompresowany</td></tr>
<tr><td>MP4, MKV, AVI</td><td>kontenery wideo; H.264 to kodek</td></tr></table>
<p>RGB: światło, ekran, model addytywny. CMYK: druk, model subtraktywny (K = czarny). HSL: odcień, nasycenie, jasność. Głębia 8 bitów = 256 kolorów, 24 bity = 16 777 216. Rozmiar bitmapy = szerokość × wysokość × bajty na piksel (24 bity = 3 B). Druk 300 dpi, ekran liczy się w pikselach. CD audio: 44,1 kHz, 16 bitów.</p>
<h3>Bazy danych</h3>
<table><tr><th>Grupa</th><th>Polecenia</th></tr>
<tr><td>DDL (definicja)</td><td>CREATE, ALTER, DROP, TRUNCATE</td></tr>
<tr><td>DML (dane)</td><td>SELECT, INSERT, UPDATE, DELETE</td></tr>
<tr><td>DCL (uprawnienia)</td><td>GRANT, REVOKE</td></tr>
<tr><td>TCL (transakcje)</td><td>START TRANSACTION, COMMIT, ROLLBACK</td></tr></table>
<p>Kolejność klauzul: SELECT … FROM … JOIN … ON … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT. WHERE filtruje wiersze, HAVING grupy. NULL sprawdza się przez IS NULL. DELETE usuwa wiersze, TRUNCATE też, ale zeruje AUTO_INCREMENT, a DROP usuwa całą tabelę.</p>
<p>1NF: wartości atomowe. 2NF: kolumny zależą od całego klucza. 3NF: brak zależności między kolumnami niekluczowymi. ACID: atomowość, spójność, izolacja, trwałość. Klucz obcy wskazuje klucz główny innej tabeli, relację wiele do wielu robi się tabelą pośrednią.</p>
<h3>Kody HTTP</h3>
<table><tr><th>Kod</th><th>Znaczenie</th></tr>
<tr><td>200</td><td>OK</td></tr><tr><td>301 / 302</td><td>przekierowanie trwałe / tymczasowe</td></tr>
<tr><td>403</td><td>brak uprawnień</td></tr><tr><td>404</td><td>nie znaleziono</td></tr><tr><td>500</td><td>błąd serwera</td></tr></table>
<h3>Bezpieczeństwo aplikacji</h3>
<table><tr><th>Atak</th><th>Ochrona</th></tr>
<tr><td>SQL injection</td><td>zapytania przygotowane, mysqli_real_escape_string, rzutowanie (int)</td></tr>
<tr><td>XSS</td><td>htmlspecialchars przy wypisywaniu danych od użytkownika</td></tr>
<tr><td>kradzież haseł z bazy</td><td>password_hash i password_verify, nigdy zwykły tekst</td></tr>
<tr><td>obejście walidacji</td><td>sprawdzanie danych także w PHP, nie tylko w JS</td></tr></table>
<h3>Programowanie</h3>
<p>Schemat blokowy: owal start i stop, prostokąt operacja, równoległobok wejście i wyjście, romb warunek. Klasa to szablon, obiekt to jej instancja. Hermetyzacja: private, protected, public. Dziedziczenie: klasa potomna rozszerza bazową. Polimorfizm: ta sama metoda działa różnie w różnych klasach. Rekurencja wymaga warunku stopu. Wyszukiwanie binarne działa tylko na posortowanej tablicy.</p>
<h3>BHP</h3>
<p>Oczy 40–75 cm od ekranu, górna krawędź monitora na wysokości oczu lub niżej, okno z boku. Po każdej godzinie pracy przy komputerze 5 minut przerwy. Pożar urządzenia pod napięciem: gaśnica CO₂. Porażenie prądem: najpierw odłącz prąd. Nieprzytomny, oddycha: pozycja boczna ustalona. RKO: 30 uciśnięć i 2 oddechy. Numer alarmowy 112.</p>` }
];
// Ćwiczenia z grafiki: plik zapisany w praca/grafika jest sprawdzany przez getimagesize (wymiary, format, kanał alfa).
const GRAFIKA = [
  { plik: 'baner450.jpg', zrodlo: 'arkusze/probny1/baner.jpg', t: 'Przeskaluj baner.jpg (1200 × 800) do szerokości 450 px z zachowaniem proporcji. Zapisz jako baner450.jpg.', cel: '450 × 300 px, JPEG', spr: g => g[0] === 450 && Math.abs(g[1] - 300) <= 2 && g.mime === 'image/jpeg' },
  { plik: 'talerz200.png', zrodlo: 'arkusze/probny2/talerz.jpg', t: 'Przeskaluj talerz.jpg (600 × 600) do 200 × 200 px i zapisz w formacie PNG jako talerz200.png.', cel: '200 × 200 px, PNG', spr: g => g[0] === 200 && g[1] === 200 && g.mime === 'image/png' },
  { plik: 'polka.jpg', zrodlo: 'arkusze/probny3/ksiazki.jpg', t: 'Wykadruj z ksiazki.jpg (1000 × 500) kwadrat 500 × 500 px, bez skalowania. Zapisz jako polka.jpg.', cel: '500 × 500 px, JPEG', spr: g => g[0] === 500 && g[1] === 500 && g.mime === 'image/jpeg' },
  { plik: 'obrot.jpg', zrodlo: 'arkusze/probny4/zwierze2.jpg', t: 'Obróć zwierze2.jpg (800 × 600) o 90° i zapisz jako obrot.jpg.', cel: '600 × 800 px, JPEG', spr: g => g[0] === 600 && g[1] === 800 && g.mime === 'image/jpeg' },
  { plik: 'talerz_alfa.png', zrodlo: 'arkusze/probny2/talerz.jpg', t: 'Usuń tło wokół talerza z talerz.jpg (kanał alfa, różdżka, Delete) i zapisz jako talerz_alfa.png z przezroczystością.', cel: 'PNG z kanałem alfa', spr: g => g.mime === 'image/png' && g.alfa }
];
const SESJE = [
  ['2026-czerwiec', 'czerwiec 2026', true], ['2026-styczen', 'styczeń 2026', true], ['2025-czerwiec', 'czerwiec 2025', true], ['2025-styczen', 'styczeń 2025', false],
  ['2024-czerwiec', 'czerwiec 2024', false], ['2024-styczen', 'styczeń 2024', true], ['2023-czerwiec', 'czerwiec 2023', true], ['2023-styczen', 'styczeń 2023', true],
  ['2022-czerwiec', 'czerwiec 2022', true], ['2022-styczen', 'styczeń 2022', true], ['2021-czerwiec', 'czerwiec 2021', true]
].map(([id, nazwa, zalaczniki]) => ({ id, nazwa, zalaczniki }));
