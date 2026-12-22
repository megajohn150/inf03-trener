<?php
$polaczenie = mysqli_connect('localhost', 'root', '', 'kino');
?>
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Kino Kadr</title>
  <link rel="stylesheet" href="styl.css">
</head>
<body>
  <header>
    <img src="baner.jpg" alt="Sala kinowa">
    <h1><a href="repertuar.php">Kino Kadr</a></h1>
  </header>
  <main>
    <section id="filmy">
      <h2>Filmy</h2>
      <div id="lista">
        <?php
        $wynik = mysqli_query($polaczenie, 'SELECT id, tytul, gatunek, czas, plakat FROM filmy ORDER BY tytul');
        while ($film = mysqli_fetch_assoc($wynik)) {
            echo "<article class='film'><a href='film.php?id={$film['id']}'><img src='{$film['plakat']}' alt='{$film['tytul']}'></a>
              <h3>{$film['tytul']}</h3><p>{$film['gatunek']}, {$film['czas']} min</p></article>";
        }
        ?>
      </div>
    </section>
    <aside id="dzis">
      <h2>Piątek, 15 maja</h2>
      <ol>
        <?php
        $wynik = mysqli_query($polaczenie, "SELECT seanse.godzina, filmy.tytul, sale.nazwa FROM seanse JOIN filmy ON seanse.film_id = filmy.id JOIN sale ON seanse.sala_id = sale.id WHERE seanse.data_seansu = '2026-05-15' ORDER BY seanse.godzina");
        while ($seans = mysqli_fetch_assoc($wynik)) {
            echo "<li>{$seans['godzina']} {$seans['tytul']} (sala {$seans['nazwa']})</li>";
        }
        mysqli_close($polaczenie);
        ?>
      </ol>
    </aside>
  </main>
  <footer><p>Stronę wykonał: 00000000000</p></footer>
</body>
</html>
