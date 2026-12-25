<div align="center">

# Trener INF.03

### Lokalna strona do nauki do egzaminu zawodowego INF.03, z teorią i praktyką sprawdzaną automatycznie

<p>
  <img src="https://img.shields.io/badge/PHP-8.2-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 8.2">
  <img src="https://img.shields.io/badge/MariaDB-003545?style=for-the-badge&logo=mariadb&logoColor=white" alt="MariaDB">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
</p>
<p>
  <img src="https://img.shields.io/badge/XAMPP-FB7A24?style=for-the-badge&logo=xampp&logoColor=white" alt="XAMPP">
  <img src="https://img.shields.io/badge/platforma-macOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="Platforma: macOS">
  <img src="https://img.shields.io/badge/dzia%C5%82a-offline-555555?style=for-the-badge" alt="Działa offline">
  <img src="https://img.shields.io/badge/framework-brak-555555?style=for-the-badge" alt="Bez frameworka">
</p>

> Napisz zapytanie. Uruchom. Zobacz, czy wynik zgadza się ze wzorem.

<img src="zrzuty/start.png" alt="Strona startowa trenera INF.03" width="820">

</div>

---

## O projekcie

Lokalna strona do nauki do egzaminu zawodowego **INF.03** (tworzenie i administrowanie
stronami, aplikacjami internetowymi i bazami danych). Obejmuje teorię i praktykę. Działa
offline na Macu z XAMPP, bez kont i chmury. AI jest tylko pod dwoma przyciskami: „Dlaczego źle?” i „Sprawdź z AI”. Reszta działa bez niego.

Zadania nie są sprawdzane po tekście. Twoje zapytanie SQL i Twój skrypt PHP naprawdę się
wykonują, a wynik jest porównywany z wynikiem wzorcowego rozwiązania.

## Co jest w środku

| Część | Zawartość |
|---|---|
| **Praktyka** | 151 zadań w 30 tematach, każdy temat z krótką lekcją: SQL 51 (z użytkownikami i uprawnieniami), PHP 35, HTML 20, CSS 20, JavaScript 25 |
| **Teoria** | 603 pytania ABCD z 7 działów, losowane serie po 10 (najpierw te, w których się mylisz); opcja „Nie wiem” zalicza pytanie jako błędne; odpowiedziane pytanie wraca najwcześniej pojutrze |
| **Egzamin ABCD** | 40 pytań w 60 minut, jak na prawdziwym egzaminie |
| **Arkusze** | 6 arkuszy próbnych ocenianych automatycznie (PHP: „Wypożyczalnia rowerów”, „Biblioteka szkolna”, „Kino Kadr”; JS: „Catering Smakosz”, „Schronisko Łapa”, „Planer treningu”) oraz 11 prawdziwych sesji CKE z zegarem 150 minut, oceną z AI i ręcznym wpisem punktów |
| **Poradniki** | egzamin krok po kroku, GIMP z 5 ćwiczeniami sprawdzanymi automatycznie, phpMyAdmin i zrzuty ekranu, ściąga ze wzorcami HTML, PHP, JS, CSS i kwerend, teoria w pigułce (tabele do części pisemnej) |
| **Powtórka** | wraca do zrobionych zadań, zaczynając od tych, które nie wyszły |

Postęp zapisuje się w `dane/postep.json`, a gdy serwer nie odpowiada, w pamięci przeglądarki. Na stronie startowej ustawisz datę egzaminu, pobierzesz kopię postępu, wczytasz ją albo zaczniesz od nowa.

<table>
  <tr>
    <td width="33%"><img src="zrzuty/sql.png" alt="Lekcja i zadania SQL"></td>
    <td width="33%"><img src="zrzuty/abcd.png" alt="Pytanie z teorii ABCD"></td>
    <td width="33%"><img src="zrzuty/arkusz.png" alt="Arkusz próbny Wypożyczalnia rowerów"></td>
  </tr>
  <tr>
    <td align="center">Lekcja i zadania SQL</td>
    <td align="center">Teoria ABCD</td>
    <td align="center">Arkusz próbny</td>
  </tr>
</table>

## Jak sprawdzane są zadania

- **SQL**: baza ćwiczeń jest odtwarzana od zera, potem wykonywane jest Twoje zapytanie i zapytanie wzorcowe, a wyniki są porównywane. Dla `INSERT`, `UPDATE` i `DELETE` porównywany jest stan bazy po wykonaniu. Wszystko dzieje się na dwóch zestawach danych (`sql/sklep.sql` i `sql/sklep2.sql`), więc warunek dopasowany do konkretnych wierszy nie przejdzie. `CREATE USER`, `GRANT` i `REVOKE` są porównywane po treści polecenia, bo konto ćwiczeń nie może zarządzać użytkownikami.
- **PHP**: Twój kod naprawdę się uruchamia z danymi z formularza (`$_POST`, `$_GET`, `$_COOKIE`). Wynik, stan bazy i zapisane pliki są porównywane ze wzorem.
- **HTML**: podgląd strony i sprawdzenie, czy wymagane elementy są na miejscu.
- **CSS**: porównanie wyliczonych stylów i położenia elementów z wynikiem wzoru, przy kilku szerokościach okna. Przechodzi każdy poprawny zapis, nie tylko jeden konkretny.
- **JavaScript**: skrypt działa w izolowanej ramce, która klika i wpisuje za Ciebie, a wyniki są porównywane ze wzorem.
- **Arkusze próbne**: pliki z `praca/<arkusz>/` są oceniane według kryteriów podobnych do zasad CKE (wszystkie poza 2–3 automatycznie, resztę zaznaczasz ręcznie). Ocena klika w stronę, wysyła formularze i otwiera ją z parametrami w adresie.
- **Grafika**: pliki z `praca/grafika/` są sprawdzane pod kątem wymiarów, formatu i przezroczystości.

## Wymagania

- macOS
- XAMPP 8.2 z włączonym MySQL (MariaDB). Apache nie jest potrzebny, bo aplikacja ma własny serwer PHP.
- Przeglądarka: Chrome, Safari albo Firefox

## Uruchomienie

1. Włącz MySQL w XAMPP.
2. Tylko za pierwszym razem utwórz bazę ćwiczeń i użytkownika, który widzi wyłącznie ją:

   ```bash
   /Applications/XAMPP/xamppfiles/bin/mysql -u root < sql/instalacja.sql
   ```

3. Kliknij dwukrotnie `start.command`. Strona otworzy się pod adresem http://127.0.0.1:8003. Zamknięcie okna terminala wyłącza serwer.

Rozwiązania arkuszy próbnych zapisuj w `praca/probny1/` … `praca/probny6/`, a ćwiczenia z grafiki w `praca/grafika/`.

## Testy

```bash
./testy/test.sh
```

Każde zadanie ma wzór, który musi przejść, i typowy błąd, który musi odpaść. Skrypt sprawdza zadania SQL i PHP oraz kwerendy arkuszy (wymaga włączonego MySQL), a potem zadania HTML, CSS i JS w nowej karcie domyślnej przeglądarki, na chwilowym serwerze na porcie 8013. Ręcznie: http://127.0.0.1:8003/testy/test.html. Na końcu wypisuje liczbę sprawdzeń i błędów; przy błędzie kończy się kodem 1.

## Struktura

```
index.html          strona (punkt wejścia)
favicon.png         ikona strony
start.command       uruchomienie serwera dwuklikiem
router.php          wpuszcza tylko żądania z tego komputera (nagłówek Host)
api.php             serwer: postęp, pliki arkuszy, wywołania sprawdzarki
sprawdz.php         sprawdzanie SQL i PHP (piaskownica)
js/app.js           widoki, nawigacja i postęp
js/zadania.js       sprawdzanie zadań w przeglądarce (HTML/CSS/JS)
css/styl.css        wygląd
css/fonty/          czcionki lokalne (Atkinson Hyperlegible Next i Mono, Shantell Sans; licencja SIL OFL w OFL.txt)
dane/*.js           treść: lekcje, zadania, pytania ABCD, arkusze, poradniki
dane/postep.json    Twój postęp (tworzy się sam, nie trafia do repo)
sql/                instalacja bazy ćwiczeń i dwa zestawy danych sklepu do zadań
arkusze/<id>/       baza arkusza, pliki startowe i wzorcowe rozwiązanie (wzor/)
praca/<id>/         tu zapisujesz swoje rozwiązania arkuszy i grafiki (nie trafiają do repo)
testy/              testy treści i sprawdzarek (test.sh, test.php, test.html)
zrzuty/             zrzuty ekranu do tego pliku
```

## Bezpieczeństwo

<img src="https://img.shields.io/badge/serwer-tylko_127.0.0.1-555555?style=flat-square" alt="Serwer tylko na 127.0.0.1">

Aplikacja uruchamia wpisany przez Ciebie kod PHP, dlatego:

- **Dostęp tylko z Twojego komputera.** Serwer słucha tylko na `127.0.0.1:8003` i przy każdym żądaniu (także plików i Twoich stron z `praca/`) sprawdza nagłówek `Host` (`router.php`). Każde żądanie POST wymaga nagłówka `X-INF03`, którego obce strony otwarte w przeglądarce nie mogą wysłać.
- **Ograniczony proces PHP.** Kod działa w osobnym procesie, w tymczasowym folderze (`open_basedir`), bez poleceń systemowych, z limitem 64 MB pamięci i 5 sekund czasu. Po sprawdzeniu folder jest usuwany.
- **Osobna baza.** Zadania łączą się jako użytkownik `inf03cwiczenia`, który ma dostęp tylko do bazy `inf03cwiczenia`. Baza jest odtwarzana przed każdym sprawdzeniem. Kod logujący się jako `root` jest odrzucany.

Zabezpieczenia chronią przed pomyłkami i obcymi stronami. Nie są piaskownicą do uruchamiania cudzego, celowo złośliwego kodu.

Hasło użytkownika ćwiczeń w `sql/instalacja.sql` jest celowo proste: konto działa tylko lokalnie i ma dostęp wyłącznie do bazy ćwiczeń.

## Znane ograniczenia

- Pytania ABCD są napisane od zera przez Claude. Nie pochodzą z banku CKE, który nie jest publiczny, i nikt ich nie weryfikował. Jeśli odpowiedź wygląda na błędną, popraw ją w `dane/abcd.js` lub `dane/abcd2.js` (poprawna jest zawsze pierwsza opcja).
- `CREATE USER`, `GRANT` i `REVOKE` są sprawdzane po treści, nie wykonywane: nietypowy, ale poprawny zapis (np. uprawnienia do pojedynczych kolumn) może nie przejść.
- Prawdziwe sesje to linki do arkusze.pl. Bez internetu nie działają, a plików nie ma w repo.
- Wygląd strony (kolory, „czy ładnie wygląda”) nie jest oceniany automatycznie.

## „Dlaczego źle?”

Po błędnej odpowiedzi w kursie (SQL, PHP, HTML, CSS, JavaScript) pojawia się przycisk **„Dlaczego źle?”**. AI czyta Twój kod i wynik sprawdzenia i w 2–3 zdaniach mówi, co jest nie tak, bez gotowego rozwiązania. Nie liczy się to jako podgląd. AI może się pomylić.

- Zadanie i Twój kod trafiają do OpenRoutera. Jedno pytanie kosztuje ułamek centa.
- Klucz na Macu jest ten sam co niżej, w pęku kluczy. Na serwerze z Linuksem leży w pliku `~/.config/inf03/openrouter` (poza folderem strony).

## Ocena prawdziwych sesji z AI

Działa tylko na Macu. Zapisz pracę w `praca/s-<sesja>/` (na przykład `praca/s-2026-czerwiec/`, bez podfolderów), otwórz sesję i kliknij **„Sprawdź z AI”**.

- Aplikacja pobiera zasady oceniania z arkusze.pl do `dane/cke/` (poza repo) i odczytuje z nich kryteria.
- Każde kryterium dostaje werdykt: spełnione, niespełnione albo „sprawdź sam”. Obok jest treść z klucza z linkiem do strony PDF-a i fragment Twojego kodu z linkiem do wiersza w VS Code. Werdykt możesz zmienić, punkty przeliczą się same.
- „Spełnione” bez cytatu, który naprawdę jest w pliku, zmienia się w „sprawdź sam”. Układ bloków na ekranie zawsze sprawdzasz okiem.
- Strony PHP są otwierane w trakcie oceny, więc zaimportuj wcześniej bazę z arkusza.
- Potrzebny jest klucz [OpenRouter](https://openrouter.ai) w pęku kluczy: `security add-generic-password -s openrouter -a "$USER" -w`. Jedna ocena kosztuje około centa. Twoje pliki trafiają do OpenRoutera, a numery z 11 cyfr są zasłaniane.

## Licencja

Kod: MIT, zobacz [LICENSE](LICENSE). Czcionki w `css/fonty/` mają własną licencję SIL OFL (`OFL.txt`).
