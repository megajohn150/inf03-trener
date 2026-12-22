CREATE TABLE osoby (
  id INT PRIMARY KEY AUTO_INCREMENT,
  imie VARCHAR(30) NOT NULL,
  miasto VARCHAR(30) NOT NULL
);
INSERT INTO osoby VALUES (1,'Kuba','Opole'),(2,'Zosia','Gdynia'),(3,'Marek','Opole'),(4,'Iga','Lublin');

CREATE TABLE cwiczenia (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nazwa VARCHAR(40) NOT NULL,
  miejsce VARCHAR(20) NOT NULL,
  kcal_min INT NOT NULL
);
INSERT INTO cwiczenia VALUES
(1,'Bieganie','plener',10),(2,'Rower szosowy','plener',8),(3,'Rower stacjonarny','siłownia',7),
(4,'Pływanie','basen',9),(5,'Joga','siłownia',3),(6,'Wiosła','siłownia',11);

CREATE TABLE treningi (
  id INT PRIMARY KEY AUTO_INCREMENT,
  osoba_id INT NOT NULL,
  cwiczenie_id INT NOT NULL,
  data_treningu DATE NOT NULL,
  minuty INT NOT NULL,
  FOREIGN KEY (osoba_id) REFERENCES osoby(id),
  FOREIGN KEY (cwiczenie_id) REFERENCES cwiczenia(id)
);
INSERT INTO treningi VALUES
(1,1,1,'2026-04-02',45),(2,1,2,'2026-04-04',90),(3,2,4,'2026-04-02',60),(4,2,5,'2026-04-03',30),
(5,3,1,'2026-04-05',25),(6,3,3,'2026-04-06',40),(7,2,4,'2026-04-07',75),(8,1,5,'2026-04-08',20);
