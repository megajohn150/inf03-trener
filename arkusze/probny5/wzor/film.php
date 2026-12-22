<?php
$polaczenie = mysqli_connect('localhost', 'root', '', 'kino');
$idFilmu = (int) ($_GET['id'] ?? 0);
$wynik = mysqli_query($polaczenie, "SELECT tytul, wiek, plakat, opis FROM filmy WHERE id = $idFilmu");
$film = mysqli_fetch_assoc($wynik);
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
    <section id="szczegoly">
      <?php
      if (!$film) {
          echo '<p>Nie ma takiego filmu</p>';
      } else {
          echo "<h2>{$film['tytul']}</h2><img src='{$film['plakat']}' alt='{$film['tytul']}'><p>{$film['opis']}</p><p>Od lat: {$film['wiek']}</p>";
          echo '<table><tr><th>Data</th><th>Godzina</th><th>Sala</th><th>Cena</th></tr>';
          $wynik = mysqli_query($polaczenie, "SELECT seanse.data_seansu, seanse.godzina, sale.nazwa, seanse.cena FROM seanse JOIN sale ON seanse.sala_id = sale.id WHERE seanse.film_id = $idFilmu ORDER BY seanse.data_seansu, seanse.godzina");
          while ($seans = mysqli_fetch_assoc($wynik)) {
              echo "<tr><td>{$seans['data_seansu']}</td><td>{$seans['godzina']}</td><td>{$seans['nazwa']}</td><td>{$seans['cena']} zł</td></tr>";
          }
          echo '</table>';
      }
      mysqli_close($polaczenie);
      ?>
    </section>
  </main>
  <footer><p>Stronę wykonał: 00000000000</p></footer>
</body>
</html>
