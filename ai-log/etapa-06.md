# AI Log - Etapa 6

**Context:** Conectarea aplicației React („Restaurant App”) la un API mock (`json-server`) pentru încărcarea listei de preparate și gestionarea stărilor de încărcare și eroare.

**Prompturi principale și ajutor primit:**
- Am configurat `json-server` cu fișierul `frontend/db.json` (resursa `preparate`) și scriptul `"api"` în `package.json` pe portul `3001`.
- Am izolat cererile HTTP în `frontend/src/api.js`, folosind variabila de mediu `VITE_API_URL` (`http://localhost:3001` implicit) și funcția comună `request()`.
- Am înlocuit datele statice din componenta principală cu apelul asincron `fetchPreparate()` într-un `useEffect` la montare, folosind variabila `ignore` pentru cleanup.
- Am adăugat stările `loading` și `error` în interfață, marcate cu atributele `data-testid="loading"` și `data-testid="error"`.

**Rezultat:** Lista de preparate se încarcă dinamic din `db.json`, iar aplicația afișează mesaje clare în timpul încărcării sau dacă serverul API este oprit.