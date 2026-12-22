CREATE TABLE filmy (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tytul VARCHAR(60) NOT NULL,
  gatunek VARCHAR(30) NOT NULL,
  czas INT NOT NULL,
  wiek INT NOT NULL,
  plakat VARCHAR(30) NOT NULL,
  opis TEXT NOT NULL
);
INSERT INTO filmy VALUES
(1,'Ostatni przystanek','dramat',128,12,'film1.jpg','Kierowca autobusu wyrusza w swoją ostatnią trasę i zabiera ze sobą nieznajomą.'),
(2,'Kosmiczna kuchnia','komedia',95,7,'film2.jpg','Kucharz trafia na stację orbitalną, gdzie nikt nie jadł pierogów.'),
(3,'Cień latarni','kryminał',134,15,'film3.jpg','W portowym mieście co noc gaśnie jedna latarnia.'),
(4,'Mapa wiatru','przygodowy',121,7,'film4.jpg','Rodzeństwo płynie starą łodzią na wyspę, której nie ma na mapach.'),
(5,'Robot Franek','animacja',84,0,'film5.jpg','Robot z wypożyczalni narzędzi postanawia zostać muzykiem.'),
(6,'Nocny kurs','thriller',142,16,'film6.jpg','Taksówkarka odkrywa, że wszyscy pasażerowie podają ten sam adres.');

CREATE TABLE sale (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nazwa VARCHAR(20) NOT NULL,
  miejsca INT NOT NULL
);
INSERT INTO sale VALUES (1,'Duża',220),(2,'Mała',80),(3,'Studyjna',40);

CREATE TABLE seanse (
  id INT PRIMARY KEY AUTO_INCREMENT,
  film_id INT NOT NULL,
  sala_id INT NOT NULL,
  data_seansu DATE NOT NULL,
  godzina VARCHAR(5) NOT NULL,
  cena INT NOT NULL,
  FOREIGN KEY (film_id) REFERENCES filmy(id),
  FOREIGN KEY (sala_id) REFERENCES sale(id)
);
INSERT INTO seanse VALUES
(1,1,1,'2026-05-15','20:15',28),(2,2,2,'2026-05-15','17:30',24),(3,5,1,'2026-05-15','10:00',18),
(4,3,3,'2026-05-15','19:00',26),(5,1,2,'2026-05-16','18:00',28),(6,4,1,'2026-05-16','15:30',24),
(7,6,1,'2026-05-16','21:00',30),(8,5,2,'2026-05-16','11:00',18),(9,1,3,'2026-05-13','19:30',22),
(10,2,1,'2026-05-13','17:00',20),(11,6,2,'2026-05-12','21:15',22),(12,4,1,'2026-05-17','12:00',24);
