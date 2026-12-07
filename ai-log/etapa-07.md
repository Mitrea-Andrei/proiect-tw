# AI Log - Etapa 7

**Context:** Implementarea formularului controlat de adăugare preparate, validarea datelor pe client și persistarea operațiilor CRUD (adăugare, bifare, ștergere) pe server.

**Prompturi principale și ajutor primit:**
- Am transformat `TaskForm.jsx` într-un formular controlat (`value` și `onChange` pentru denumirea preparatului și prioritate) cu prevenirea reîncărcării paginii (`e.preventDefault()`).
- Am adăugat validare înainte de trimitere (titlu obligatoriu, lungime maximă 100 de caractere) și dezactivarea butonului de submit (`disabled={trimite}`) pe durata cererii HTTP.
- Am implementat funcțiile `createPreparat` (`POST`), `updatePreparat` (`PATCH`) și `deletePreparat` (`DELETE`) în `api.js` și am actualizat state-ul local doar după confirmarea serverului.
- Am configurat fișierul `tw.json` la rădăcina proiectului și am adăugat toate atributele `data-testid` necesare verificării automate.

**Rezultat:** Utilizatorul poate adăuga, bifa și șterge preparate, iar toate modificările persistă după reîncărcarea paginii (`F5`).