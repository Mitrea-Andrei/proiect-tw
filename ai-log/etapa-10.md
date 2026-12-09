# AI Log - Etapa 10 + Stilizare 3D

**Context:** Migrarea datelor din memoria serverului într-o bază de date relațională MariaDB rulată în Docker, implementarea interogărilor parametrizate cu `LEFT JOIN`, adăugarea operației de editare pentru CRUD complet și redesenarea interfeței într-un stil 3D inspirat din estetica *Lord Lounge* (mahon închis, catifea roșu-carmin și accente aurii).

**Prompturi principale și ajutor primit:**
- **Bază de date și Docker:** Am configurat `docker-compose.yml` cu imaginea `mariadb:11.4`, volum persistent `db_data` și inițializarea automată din `database/schema.sql` (trei tabele: `users`, `categorii`, `preparate`, cu chei primare și chei străine `ON DELETE CASCADE` / `ON DELETE SET NULL`).
- **Backend SQL și validare:** Am conectat Express la MariaDB prin `mysql2/promise` (`db.js`) și `dotenv`, am rescris rutele din `routes/preparate.js` cu interogări parametrizate (`?`) și `LEFT JOIN categorii`, am adăugat `GET /categorii` și am tratat eroarea `ER_NO_REFERENCED_ROW_2` ca HTTP `400`.
- **Frontend CRUD complet:** Am transformat `TaskForm.jsx` într-un formular refolosibil pentru adăugare și editare, am afișat categoria pe carduri și am implementat editarea și ștergerea în `TaskDetaliuPage.jsx`.
- **Stilizare 3D (*Lord Lounge*):** Am actualizat tema globală în `index.css` (perspectivă 3D, panouri din mahon cu reflexii aurii, butoane tactile 3D și fonturile *Cormorant Garamond* / *Plus Jakarta Sans*), am creat componenta interactivă `LoungeHero3D.jsx` cu candelabru 3D animat și am adăugat efect de înclinare 3D cu fascicul de lumină la mișcarea cursorului pe `TaskCard.jsx`.

**Rezultat:** Aplicația oferă CRUD complet cu persistență în MariaDB și o interfață 3D interactivă, responsive, cu toate funcționalitățile păstrate intacte.